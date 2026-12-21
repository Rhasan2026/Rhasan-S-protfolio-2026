"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { WordReveal, APPLE_EASE } from "./Reveal";

/**
 * Apple-style page hero shared by every route.
 * Eyebrow fades first, headline reveals word-by-word with blur,
 * description rises, badges spring in. Accent color per page.
 */
export default function PageHero({
  eyebrow,
  title,
  accentTitle,
  description,
  badges,
  accent = "accent",
}: {
  eyebrow: string;
  title: string;
  accentTitle?: string;
  description: ReactNode;
  badges?: ReactNode;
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
      <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 sm:pt-16">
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
      </div>
    </section>
  );
}
