"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText, Activity, Globe,
  Zap,
  Gauge,
  Database,
  Bot,
  Search,
  ShieldCheck,
} from "lucide-react";
import { fadeUp, staggerContainer } from "@/components/dynamic/DynamicLayouts";
import { WordReveal } from "@/components/dynamic/DynamicLayouts";

// SSR-safe dynamic import with a crisp CSS radial glow fallback
const NeuralCoreCanvas = dynamic(
  () => import("@/components/three/NeuralCoreCanvas"),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden
        className="flex h-full w-full items-center justify-center"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(99,102,241,0.28) 0%, rgba(6,182,212,0.12) 42%, transparent 70%)",
        }}
      >
        <div className="animate-float-slow h-48 w-48 rounded-full border border-accent/40 bg-accent/10 shadow-[0_0_90px_-10px_rgba(6,182,212,0.55)]" />
      </div>
    ),
  }
);

const TABS = [
  {
    id: "rag",
    label: "AI & RAG SaaS",
    icon: Bot,
    accent: "text-accent-indigo",
    border: "border-accent-indigo/30",
    metrics: [
      { icon: Database, text: "pgvector HNSW hybrid retrieval" },
      { icon: Zap, text: "26-model LLM gateway · 38ms proxy latency" },
      { icon: FileText, text: "Citation-grounded answers, by design" },
    ],
    terminal: [
      { prompt: "> ", cmd: "rag.search('enterprise pricing policy')", out: "→ 3 passages retrieved · 12ms" },
      { prompt: "> ", cmd: "llm.route(task='answer')", out: "→ groq/llama-4 · 38ms · $0.0002" },
      { prompt: "> ", cmd: "answer.citations", out: "→ [handbook.pdf#p12, faq.md#q3]" },
    ],
  },
  {
    id: "rust",
    label: "Rust + REA Engine",
    icon: Zap,
    accent: "text-accent-rust",
    border: "border-accent-rust/30",
    metrics: [
      { icon: Gauge, text: "Sub-5ms p95 API response times" },
      { icon: Database, text: "Memory-safe multithreaded execution" },
      { icon: Activity, text: "REA event bus & recommendation agents" },
    ],
    terminal: [
      { prompt: "$ ", cmd: "cargo run --release --bin rea-core", out: "→ axum::server bound on 0.0.0.0:8080" },
      { prompt: "$ ", cmd: "wrk -t8 -c200 -d10s /api/recommend", out: "→ p50 1.9ms · p95 4.6ms · 0 errors" },
      { prompt: "$ ", cmd: "rea.stream --agent routing", out: "→ 12,480 events/s · 0 dropped" },
    ],
  },
  {
    id: "seo",
    label: "SEO / GEO / AEO",
    icon: Search,
    accent: "text-accent-emerald",
    border: "border-accent-emerald/30",
    metrics: [
      { icon: Gauge, text: "Core Web Vitals budgets enforced" },
      { icon: Search, text: "Featured snippets & answer surfaces" },
      { icon: Globe, text: "Cited by ChatGPT, Gemini & Perplexity" },
    ],
    terminal: [
      { prompt: "$ ", cmd: "lighthouse --preset=desktop", out: "→ Performance 100 · SEO 100 · A11y 100" },
      { prompt: "$ ", cmd: "schema.validate --type=FAQPage", out: "→ 0 errors · 5 entities grounded" },
      { prompt: "$ ", cmd: "geo.audit --engine=perplexity", out: "→ brand cited in 8/10 money prompts" },
    ],
  },
];

const TRUST_ITEMS = [
  { value: "20+", label: "Production Apps Delivered" },
  { value: "26+", label: "AI Models Integrated" },
  { value: "CWV", label: "Performance Budgets" },
  { value: "2 Months", label: "Free Maintenance" },
];

function SystemPreviewTabs() {
  const [active, setActive] = useState(TABS[0].id);
  const tab = TABS.find((t) => t.id === active)!;
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <div className={`glass-surface rounded-2xl border ${tab.border} p-4 sm:p-5`}>
      {/* Tab bar with shared-element pill */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Live system previews">
        {TABS.map((t, i) => {
          const isActive = t.id === active;
          return (
            <button type="button"
              key={t.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`system-tab-${t.id}`}
              aria-selected={isActive}
              aria-controls="system-tab-panel"
              tabIndex={isActive ? 0 : -1}
              onKeyDown={(e) => {
 // ARIA tabs pattern: arrows move + activate, Home/End jump.
                const idx = TABS.findIndex((x) => x.id === active);
                let next = idx;
                if (e.key === "ArrowRight") next = (idx + 1) % TABS.length;
                else if (e.key === "ArrowLeft") next = (idx - 1 + TABS.length) % TABS.length;
                else if (e.key === "Home") next = 0;
                else if (e.key === "End") next = TABS.length - 1;
                else return;
                e.preventDefault();
                setActive(TABS[next].id);
                tabRefs.current[next]?.focus();
              }}
              onClick={() => setActive(t.id)}
              className={`relative rounded-xl px-3 py-2 text-[13px] font-semibold transition-colors duration-200 ${
                isActive ? "text-primary" : "text-secondary hover:text-primary"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="heroActiveTabPill"
                  className="absolute inset-0 rounded-xl bg-white/[0.08] ring-1 ring-white/10"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <t.icon size={14} strokeWidth={1.75} />
                {t.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Terminal preview */}
      <div
        id="system-tab-panel"
        role="tabpanel"
        aria-labelledby={`system-tab-${tab.id}`}
        className="hero-terminal mt-4 overflow-hidden rounded-xl border border-border-subtle bg-obsidian/80 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]"
      >
        <div className="flex items-center gap-1.5 border-b border-border-subtle px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          <span className="ml-2 font-mono text-[11px] text-muted">
            {tab.id === "rust" ? "rea-core, zsh" : "rhasan-platform, terminal"}
          </span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={tab.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-2 px-4 py-4 font-mono text-[12px] leading-relaxed sm:text-[13px]"
          >
            {tab.terminal.map((line, i) => (
              <div key={i}>
                <p className="text-secondary">
                  <span className="text-accent-emerald">{line.prompt}</span>
                  {line.cmd}
                </p>
                <p className="text-muted">{line.out}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Metrics row */}
      <ul className="mt-4 grid gap-2">
        {tab.metrics.map((m) => (
          <li key={m.text} className="flex items-center gap-2.5 text-[13px] text-secondary">
            <m.icon size={14} strokeWidth={1.75} className={tab.accent} />
            {m.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HeroSection() {
  const [canvasReady, setCanvasReady] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const start = () => {
      if (!cancelled) setCanvasReady(true);
    };
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(start, { timeout: 1800 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(id);
      };
    }
    const timer = setTimeout(start, 900);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);
  return (
    <section className="bg-dot-grid relative overflow-hidden">
      {/* Ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(closest-side, rgba(6,182,212,0.14), rgba(99,102,241,0.08), transparent)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8 lg:pt-16">
        {/* Copy column */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3.5 py-1.5 font-mono text-[11px] text-secondary"
          >
            <ShieldCheck size={13} strokeWidth={1.75} className="text-accent-emerald" />
            60-DAY FREE MAINTENANCE · EVERY BUILD
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-5 font-display text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-primary sm:text-5xl lg:text-[54px]"
          >
            <WordReveal text="We Engineer" stagger={0.045} />
            <WordReveal
              text="Production-Grade Web Apps, Rust & AI SaaS,"
              wordClassName="text-gradient-brand"
              delay={0.35}
              stagger={0.05}
            />{" "}
            <WordReveal text="3D Experiences & Visual Studios." delay={0.4} stagger={0.035} wordClassName="text-gradient-aurora" />
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl text-[15px] leading-relaxed text-secondary sm:text-base"
          >
            From domain &amp; Cloudflare setup to Next.js, Prisma PostgreSQL, RAG
            pipelines and full SEO/GEO/AEO. Fixed-price builds from{" "}
            <span className="font-mono text-[13.5px] text-primary">$650 to $20,000</span>{" "}
            with <span className="font-semibold text-primary">2 months free maintenance</span>,{" "}
            and e-commerce post-production from{" "}
            <span className="font-mono text-[13.5px] text-accent">$0.25/image</span>.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="/services#quote"
              className="btn-premium group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-accent-solid px-5 py-3 text-sm font-semibold text-obsidian transition-all duration-200 hover:bg-cyan-400 hover:shadow-[0_0_28px_-6px_rgba(6,182,212,0.65)]"
            >
              Scope Your Project
              
            </a>
            <a
              href="/studio"
              className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-elevated px-5 py-3 text-sm font-semibold text-primary transition-colors duration-200 hover:border-accent/50 hover:text-accent"
            >
              Try the Studio, 3 Free Images
              
            </a>
          </motion.div>
          <motion.p variants={fadeUp} className="mt-3 font-mono text-[11px] text-muted">
            Replies within 24 hours · Fixed-price proposal, no obligation
          </motion.p>

          {/* Trust strip */}
          <motion.dl variants={fadeUp} className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border-subtle bg-border-subtle sm:grid-cols-4">
            {TRUST_ITEMS.map((item) => (
              <div key={item.label} className="bg-card px-4 py-4">
                <dt className="font-mono text-lg font-bold text-accent sm:text-xl">{item.value}</dt>
                <dd className="mt-1 text-[11.5px] leading-snug text-muted">{item.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Visual column: 3D core + system tabs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5"
        >
          <div className="relative h-[300px] sm:h-[340px]">
            {canvasReady ? (
              <NeuralCoreCanvas />
            ) : (
              <div
                aria-hidden
                className="h-full w-full"
                style={{
                  background:
                    "radial-gradient(circle at 50% 45%, rgba(99,102,241,0.28) 0%, rgba(6,182,212,0.12) 42%, transparent 70%)",
                }}
              />
            )}
          </div>
          <SystemPreviewTabs />
        </motion.div>
      </div>
    </section>
  );
}
