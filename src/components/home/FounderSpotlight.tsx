"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce } from "@/components/dynamic/DynamicLayouts";

const CREDENTIALS = [
  "20+ production apps delivered",
  "26+ AI models integrated (OpenAI, DeepSeek, Gemini, Groq, Anthropic)",
  "BSc CSE @ United International University (UIU), Class of 2027",
  "Ex-Developer @ ClippingBD · Full-Stack @ CODERSOFT / CoderNestHQ · DevOps",
];

export default function FounderSpotlight() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]"
      >
        {/* Portrait */}
        <motion.div variants={fadeUp} className="relative mx-auto w-full max-w-sm">
          <div
            aria-hidden
            className="absolute -inset-3 rounded-[28px] opacity-70 blur-2xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(6,182,212,0.25), rgba(99,102,241,0.15), transparent)",
            }}
          />
          <Image
            src="/images/opt/rakibul-hasan.webp"
            alt="Rakibul Hasan (Rhasan@dev), Senior Full-Stack Developer, AI/RAG Systems Architect & Studio Lead"
            width={450}
            height={450}
            sizes="(max-width: 640px) 80vw, 450px"
            priority
            className="relative rounded-3xl border border-accent/25 object-cover shadow-[0_0_60px_-18px_rgba(6,182,212,0.5)]"
          />
          <span className="dark-island absolute -bottom-3 left-1/2 flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center justify-center gap-2 rounded-full border border-accent-emerald/30 bg-obsidian/90 px-4 py-1.5 text-center font-mono text-[11px] leading-snug text-accent-emerald backdrop-blur">
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-emerald" />
            OPEN FOR AGENCY PROJECTS &amp; ENTERPRISE CONSULTING
          </span>
        </motion.div>

        {/* Copy */}
        <motion.div variants={fadeUp}>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Founder Spotlight
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary sm:text-4xl">
            Work directly with the lead architect, no agency middlemen.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-secondary">
            <span className="font-semibold text-primary">Rakibul Hasan (Rhasan@dev)</span>{" "}
            is a Senior Full-Stack Developer, AI/RAG Systems Architect and Studio
            Lead based in Chirirbandar, Dinajpur, Bangladesh, serving global remote clients. He
            personally architects every system, from the PostgreSQL schema to the
            last shader uniform.
          </p>
          <ul className="mt-6 space-y-3">
            {CREDENTIALS.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-sm text-secondary">
                <BadgeCheck size={17} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent-emerald" />
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 rounded-xl bg-accent-solid px-5 py-3 text-sm font-semibold text-obsidian transition-all duration-200 hover:bg-cyan-400 hover:shadow-[0_0_28px_-6px_rgba(6,182,212,0.65)]"
            >
              Full founder profile
              
            </Link>
            <a
              href="https://github.com/rbkhan007"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-elevated px-5 py-3 text-sm font-semibold text-primary transition-colors duration-200 hover:border-accent/50 hover:text-accent"
            >
              20+ repos on GitHub
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
