"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce } from "@/components/dynamic/DynamicLayouts";

const CASES = [
  {
    name: "OllamoMUI",
    url: "https://ollamomui.vercel.app/",
    tagline: "#1 Free Local LLM Proxy & RAG Workspace",
    description:
      "Ollama- and OpenAI-compatible gateway routing 26+ free AI models (OpenRouter, OpenAI, Anthropic, Groq, DeepSeek, Gemini) with PostgreSQL pgvector RAG, persistent memory and a live analytics dashboard.",
    stack: ["Next.js", "pgvector", "26+ Models", "Persistent Memory"],
    accent: "text-accent-indigo",
    ring: "hover:border-accent-indigo/50",
  },
  {
    name: "GradBridge",
    url: "https://grad-bridge-beta.vercel.app/",
    tagline: "Multi-User AI Agent Workspace for CS Graduates",
    description:
      "Production workspace featuring RAG-powered chat, safe diff-approved file editing, curated knowledge bases and persistent career memory for computer-science graduates entering the job market.",
    stack: ["AI Agents", "RAG Chat", "Diff Editing", "Career Memory"],
    accent: "text-accent",
    ring: "hover:border-accent/50",
  },
  {
    name: "ClippingBD Studio Pipeline",
    url: "https://clippingbd.com/",
    tagline: "Enterprise E-Commerce Visual Post-Production",
    description:
      "High-volume workflow combining manual hand-drawn clipping paths, ghost mannequin neck joints and studio retouching with automated Python FastAPI delivery pipelines for e-commerce catalogs.",
    stack: ["FastAPI", "Hand-Drawn Paths", "Ghost Mannequin", "Bulk Delivery"],
    accent: "text-accent-emerald",
    ring: "hover:border-accent-emerald/50",
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="border-y border-border-subtle bg-card/30">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.p variants={fadeUp} className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Verified Case Studies
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-[-0.03em] text-primary sm:text-4xl"
          >
            Flagship systems, live in production.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            Not mockups — deployed platforms with real users, real latency budgets
            and real revenue. Visit each one.
          </motion.p>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {CASES.map((c) => (
              <motion.article
                key={c.name}
                variants={fadeUp}
                className={`bento-card group flex flex-col rounded-2xl p-6 ${c.ring}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className={`font-mono text-[11px] font-bold uppercase tracking-widest ${c.accent}`}>
                    {c.name}
                  </span>
                  <ExternalLink
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="text-muted transition-colors group-hover:text-primary"
                  />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold tracking-[-0.02em] text-primary">
                  {c.tagline}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-secondary">
                  {c.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {c.stack.map((t) => (
                    <span key={t} className="rounded-lg border border-border-subtle bg-elevated px-2.5 py-1 font-mono text-[11px] text-secondary">
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-secondary transition-colors group-hover:text-primary"
                >
                  Visit live deployment
                  <ArrowUpRight size={14} strokeWidth={2.2} />
                </a>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
