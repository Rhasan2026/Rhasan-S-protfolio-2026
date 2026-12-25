"use client";

import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

/* ═══════════════════════════════════════════════════════════════
   DynamicLayouts — THE single source of truth for every dynamic
   behaviour, layout primitive and skeleton on the site.

   One file powers all pages & components:
     §1  Motion language   (Apple-style easings, springs, variants)
     §2  Reveal primitives (Reveal, WordReveal, Parallax, ScrollFadeScale)
     §3  Page chrome       (PageHero, SectionShell, Container, FluidGrid, GlassCard)
     §4  Responsive hooks  (useMediaQuery / useIsMobile)
     §5  Skeleton kit      (Bone, SkeletonText, SkeletonChip)
     §6  Route skeletons   (6 unique, route-mirrored layouts)
   ═══════════════════════════════════════════════════════════════ */

/* ── §1 Motion language ─────────────────────────────────────── */

export const APPLE_EASE = [0.16, 1, 0.3, 1] as const;
export const APPLE_SPRING = {
  type: "spring",
  stiffness: 170,
  damping: 26,
  mass: 0.9,
} as const;
export const EASE = [0.22, 1, 0.36, 1] as const;
export const springDivider = {
  type: "spring",
  stiffness: 300,
  damping: 30,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export const viewportOnce = { once: true, amount: 0.2 } as const;

const inViewViewport = { once: true, amount: 0.35 } as const;

export const staggerParent: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

export const blurChild: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: APPLE_EASE },
  },
};

/* ── §2 Reveal primitives ───────────────────────────────────── */

/** Blur-in + rise — the signature Apple keynote text entrance. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  blur = 14,
  className,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  blur?: number;
  className?: string;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, amount: 0.25 }}
      transition={{ duration: 0.9, delay, ease: APPLE_EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Word-by-word blur reveal for headlines (Apple product-page hero copy). */
export function WordReveal({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.055,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden pb-[0.12em] align-bottom"
          aria-hidden
          initial="hidden"
          whileInView="visible"
          viewport={inViewViewport}
        >
          {/* Inner span slides up from below; the OUTER span is the
              intersection observer — observing a translated element that is
              clipped by its own overflow-hidden parent never fires, so the
              observer lives on the unclipped wrapper instead. */}
          <motion.span
            className={`inline-block will-change-transform ${wordClassName ?? ""}`}
            custom={i}
            variants={{
              hidden: { y: "110%", opacity: 0, filter: "blur(10px)" },
              visible: (idx: number) => ({
                y: "0%",
                opacity: 1,
                filter: "blur(0px)",
                transition: {
                  duration: 0.75,
                  delay: delay + idx * stagger,
                  ease: APPLE_EASE,
                },
              }),
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </motion.span>
      ))}
    </span>
  );
}

/** Scroll-linked parallax — element drifts at its own speed while the page scrolls. */
export function Parallax({
  children,
  distance = 60,
  className,
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/** Scroll-linked fade + scale — sections gently settle away (Apple hero exit). */
export function ScrollFadeScale({
  children,
  className,
  scaleFrom = 1,
  scaleTo = 0.92,
  fade = true,
}: {
  children: ReactNode;
  className?: string;
  scaleFrom?: number;
  scaleTo?: number;
  fade?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [scaleFrom, scaleTo]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, fade ? 0.15 : 1]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale, opacity }}>{children}</motion.div>
    </div>
  );
}

/* ── §3 Page chrome — shared layout primitives ──────────────── */

/** One responsive page container used by every section on every route. */
export function Container({
  children,
  className = "",
  size = "md",
}: {
  children: ReactNode;
  className?: string;
  size?: "md" | "lg";
}) {
  return (
    <div
      className={`mx-auto w-full ${
        size === "lg" ? "max-w-7xl" : "max-w-6xl"
      } px-4 sm:px-6 ${className}`}
    >
      {children}
    </div>
  );
}

/** Responsive auto-fit grid — 1 column on mobile, per-breakpoint above. */
export function FluidGrid({
  children,
  cols = 3,
  className = "",
}: {
  children: ReactNode;
  cols?: 2 | 3 | 4;
  className?: string;
}) {
  const colMap = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  } as const;
  return (
    <div className={`grid grid-cols-1 gap-4 ${colMap[cols]} ${className}`}>
      {children}
    </div>
  );
}

/** Glassmorphic card base — one card style across the whole site. */
export function GlassCard({
  children,
  className = "",
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={`bento-card spotlight-card group relative overflow-hidden rounded-2xl p-6 ${
        hover ? "" : "pointer-events-none"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * SectionShell — one uniform, responsive section header used by every
 * page: mono eyebrow, blur-revealed display heading, secondary lede and
 * an optional glow hairline. Reduces every hand-rolled section header
 * to a single dynamic primitive.
 */
export function SectionShell({
  eyebrow,
  title,
  accentTitle,
  description,
  align = "left",
  className = "",
  children,
}: {
  eyebrow: string;
  title: string;
  accentTitle?: string;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  /** Body rendered below the header (grids, canvases, tables…) */
  children?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <section className={`py-16 sm:py-20 ${className}`}>
      <Container>
        <Reveal>
          <p
            className={`font-mono text-[11px] font-bold uppercase tracking-widest text-accent ${
              centered ? "text-center" : ""
            }`}
          >
            {eyebrow}
          </p>
        </Reveal>
        <h2
          className={`mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-[-0.03em] text-primary sm:text-4xl ${
            centered ? "mx-auto text-center" : ""
          }`}
        >
          <WordReveal text={title} />{" "}
          {accentTitle && (
            <WordReveal
              text={accentTitle}
              wordClassName="text-gradient-brand"
              delay={0.4}
            />
          )}
        </h2>
        {description && (
          <Reveal delay={0.15}>
            <p
              className={`mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary ${
                centered ? "mx-auto text-center" : ""
              }`}
            >
              {description}
            </p>
          </Reveal>
        )}
        {children && <Reveal delay={0.2} className="mt-10">{children}</Reveal>}
      </Container>
    </section>
  );
}

/**
 * PageHero — Apple-style page hero shared by every route.
 * Eyebrow fades first, headline reveals word-by-word with blur,
 * description rises, badges spring in. Accent color per page.
 */
export function PageHero({
  eyebrow,
  title,
  accentTitle,
  description,
  badges,
  ctas,
  accent = "accent",
}: {
  eyebrow: string;
  title: string;
  accentTitle?: string;
  description: ReactNode;
  badges?: ReactNode;
  ctas?: ReactNode;
  accent?: "accent" | "accent-emerald" | "accent-rust" | "accent-indigo";
}) {
  const accentText: Record<string, string> = {
    accent: "text-accent",
    "accent-emerald": "text-accent-emerald",
    "accent-rust": "text-accent-rust",
    "accent-indigo": "text-accent-indigo",
  };

  return (
    <section className="bg-dot-grid relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[360px] w-[720px] -translate-x-1/2 rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(closest-side, rgba(6,182,212,0.13), rgba(99,102,241,0.07), transparent)",
        }}
      />
      <Container className="relative pb-8 pt-12 sm:pt-16">
        <motion.p
          initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, ease: APPLE_EASE }}
          className={`font-mono text-[11px] font-bold uppercase tracking-widest ${accentText[accent]}`}
        >
          {eyebrow}
        </motion.p>

        <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] text-primary sm:text-5xl">
          <WordReveal text={title} delay={0.15} />
          {accentTitle && (
            <>
              {" "}
              <WordReveal
                text={accentTitle}
                wordClassName="text-gradient-brand"
                delay={0.15 + title.split(" ").length * 0.055}
              />
            </>
          )}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.85, delay: 0.45, ease: APPLE_EASE }}
          className="mt-4 max-w-2xl text-[15px] leading-relaxed text-secondary"
        >
          {description}
        </motion.div>

        {badges && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 190, damping: 22, delay: 0.62 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            {badges}
          </motion.div>
        )}

        {ctas && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.68, ease: APPLE_EASE }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            {ctas}
          </motion.div>
        )}
      </Container>
    </section>
  );
}

/* ── §4 Responsive hooks ────────────────────────────────────── */

/** SSR-safe media query hook (mobile detection, reduced motion, etc.). */
export function useMediaQuery(query: string): boolean {
  const [subscribe, getSnapshot] = useMemo(() => {
    let mq: MediaQueryList | null = null;
    const listeners = new Set<() => void>();
    const notify = () => listeners.forEach((l) => l());
    return [
      (onStoreChange: () => void) => {
        if (typeof window === "undefined") return () => {};
        mq ??= window.matchMedia(query);
        listeners.add(onStoreChange);
        if (listeners.size === 1) mq.addEventListener("change", notify);
        return () => {
          listeners.delete(onStoreChange);
          if (listeners.size === 0) mq?.removeEventListener("change", notify);
        };
      },
      () => (mq ??= window.matchMedia(query)).matches,
    ] as const;
  }, [query]);
  // Server snapshot is always false — no hydration mismatch possible.
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

/** True only after hydration — the canonical no-setState-in-effect mount flag. */
const emptySubscribe = () => () => {};
export function useMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function useIsMobile(): boolean {
  return useMediaQuery("(max-width: 767px)");
}

/* ── §5 Skeleton kit ────────────────────────────────────────── */

/** Shimmering placeholder bone — the atom of every loading state. */
export function Bone({ className = "" }: { className?: string }) {
  return <div className={`shimmer rounded-xl ${className}`} aria-hidden />;
}

export function SkeletonChip({ className = "" }: { className?: string }) {
  return <Bone className={`h-8 w-28 rounded-full ${className}`} />;
}

export function SkeletonText({
  lines = 3,
  className = "",
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div className={`space-y-2.5 ${className}`} aria-hidden>
      {Array.from({ length: lines }).map((_, i) => (
        <Bone
          key={i}
          className={`h-4 ${i === lines - 1 ? "w-2/3" : "w-full"}`}
        />
      ))}
    </div>
  );
}

/* ── §6 Route skeletons — one unique shimmer layout per route ─ */

function SkeletonShell({ children }: { children: ReactNode }) {
  return (
    <div
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6"
      role="status"
      aria-label="Loading page"
    >
      {children}
    </div>
  );
}

/* ── §7 Floating back-to-top — global page chrome ──────────── */

/**
 * BackToTop — glass aurora button that floats in above the footer after
 * the user scrolls past ~1.5 viewport heights. Springs in from the
 * bottom, respects reduced motion, and is thumb-reachable + safe-area
 * aware on mobile.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () =>
      setVisible(window.scrollY > window.innerHeight * 1.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 24, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.85 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          aria-label="Back to top"
          className="icon-glass fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 h-11 w-11 cursor-pointer rounded-full text-primary"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M12 19V5" />
            <path d="m5 12 7-7 7 7" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}


/** Home — hero stack, tab pills, bento grid */
export function HomeSkeleton() {
  return (
    <SkeletonShell>
      <div className="flex flex-col items-center text-center">
        <SkeletonChip />
        <Bone className="mt-6 h-14 w-full max-w-3xl" />
        <Bone className="mt-4 h-14 w-full max-w-2xl" />
        <Bone className="mt-6 h-5 w-full max-w-xl" />
        <div className="mt-10 flex gap-3">
          <SkeletonChip />
          <SkeletonChip />
          <SkeletonChip />
        </div>
        <Bone className="mt-8 h-72 w-full max-w-4xl rounded-3xl" />
      </div>
      <FluidGrid cols={3} className="mt-16">
        {Array.from({ length: 6 }).map((_, i) => (
          <Bone key={i} className="h-44 rounded-2xl" />
        ))}
      </FluidGrid>
    </SkeletonShell>
  );
}

/** Services — pricing tiers + calculator panel */
export function ServicesSkeleton() {
  return (
    <SkeletonShell>
      <Bone className="mx-auto h-5 w-40 rounded-full" />
      <Bone className="mx-auto mt-5 h-12 w-full max-w-2xl" />
      <FluidGrid cols={4} className="mt-12">
        {Array.from({ length: 4 }).map((_, i) => (
          <Bone key={i} className="h-64 rounded-2xl" />
        ))}
      </FluidGrid>
      <Bone className="mt-10 h-96 w-full rounded-3xl" />
    </SkeletonShell>
  );
}

/** Studio — before/after stage + rate cards */
export function StudioSkeleton() {
  return (
    <SkeletonShell>
      <Bone className="mx-auto h-5 w-36 rounded-full" />
      <Bone className="mx-auto mt-5 h-12 w-full max-w-xl" />
      <Bone className="mt-12 h-80 w-full rounded-3xl" />
      <FluidGrid cols={3} className="mt-10">
        {Array.from({ length: 3 }).map((_, i) => (
          <Bone key={i} className="h-52 rounded-2xl" />
        ))}
      </FluidGrid>
    </SkeletonShell>
  );
}

/** Growth — funnel tiers + metrics */
export function GrowthSkeleton() {
  return (
    <SkeletonShell>
      <Bone className="mx-auto h-5 w-44 rounded-full" />
      <Bone className="mx-auto mt-5 h-12 w-full max-w-2xl" />
      <FluidGrid cols={3} className="mt-12">
        <Bone className="h-80 rounded-2xl" />
        <Bone className="h-80 rounded-2xl" />
        <Bone className="h-80 rounded-2xl" />
      </FluidGrid>
      <FluidGrid cols={4} className="mt-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <Bone key={i} className="h-28 rounded-2xl" />
        ))}
      </FluidGrid>
    </SkeletonShell>
  );
}

/** Free tools — tool cards + e-book vault grid */
export function FreeToolsSkeleton() {
  return (
    <SkeletonShell>
      <Bone className="mx-auto h-5 w-40 rounded-full" />
      <Bone className="mx-auto mt-5 h-12 w-full max-w-xl" />
      <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Bone className="h-96 rounded-2xl" />
        <Bone className="h-96 rounded-2xl" />
      </div>
      <FluidGrid cols={4} className="mt-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <Bone key={i} className="h-48 rounded-2xl" />
        ))}
      </FluidGrid>
    </SkeletonShell>
  );
}

/** About — founder profile + timeline */
export function AboutSkeleton() {
  return (
    <SkeletonShell>
      <div className="flex flex-col items-center">
        <Bone className="h-28 w-28 rounded-full" />
        <Bone className="mt-6 h-10 w-72" />
        <Bone className="mt-4 h-5 w-full max-w-lg" />
      </div>
      <div className="mt-14 space-y-4">
        <Bone className="h-32 w-full rounded-2xl" />
        <Bone className="h-32 w-full rounded-2xl" />
        <Bone className="h-32 w-full rounded-2xl" />
      </div>
      <Bone className="mt-8 h-64 w-full rounded-3xl" />
    </SkeletonShell>
  );
}
