"use client";

import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef, type ReactNode } from "react";

/* ────────────────────────────────────────────────────────────
   Apple-style motion primitives
   Shared ease: smooth, slightly weighty — no bounce overshoot
   ──────────────────────────────────────────────────────────── */

export const APPLE_EASE = [0.16, 1, 0.3, 1] as const;
export const APPLE_SPRING = { type: "spring", stiffness: 170, damping: 26, mass: 0.9 } as const;

const inViewViewport = { once: true, amount: 0.35 } as const;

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

/** Reusable staggered grid reveal variants (blur children). */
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
