import type { Metadata } from "next";
import { PageHero } from "@/components/dynamic/DynamicLayouts";
import { Reveal } from "@/components/dynamic/DynamicLayouts";
import AiImageGenerator from "@/components/tools/AiImageGenerator";
import EbookVault from "@/components/tools/EbookVault";
import ImageCompressor from "@/components/tools/ImageCompressor";
import ToolsNetworkBento from "@/components/flow/ToolsNetworkBento";
import { Sparkles, BookOpen, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Tools — AI Image Generator, E-Books & WebP Optimizer",
  description:
    "Three genuinely free tools: an AI image generator with style presets and instant PNG download, three engineering e-books (Full-Stack + RAG SaaS, SEO/GEO/AEO, Rust & Three.js), and a 100% browser-based image-to-WebP optimizer. No sign-up required.",
  alternates: { canonical: "/free-tools" },
  openGraph: {
    title: "RhasanStudio Free Tools — AI Image Generator, E-Books & WebP Optimizer",
    description:
      "Free AI image generation, engineering e-books and a browser WebP converter — no sign-up required.",
    url: "/free-tools",
  },
};

const SECTIONS = [
  {
    icon: Sparkles,
    label: "Free AI Image Generator",
    desc: "Prompt it, style it, download the PNG — powered by the same multi-model gateway used in client SaaS builds.",
  },
  {
    icon: BookOpen,
    label: "Free Engineering & Growth E-Books",
    desc: "Three full-length PDFs: the 2026 RAG SaaS architecture playbook, SEO/GEO/AEO dominance, and high-performance Rust + Three.js engineering.",
  },
  {
    icon: Zap,
    label: "Browser Image Optimizer & WebP Converter",
    desc: "Batch-compress PNG/JPG to WebP entirely on your device — zero uploads, zero server cost, instant downloads.",
  },
];

export default function FreeToolsPage() {
  return (
    <div className="bg-dot-grid">
      <PageHero
        eyebrow="/ Free Tools — No Sign-Up Required"
        title="Useful tools first."
        accentTitle="Pitches second."
        description="The same engines that power our client platforms — unlocked for free. If they save you time, imagine what a full build would do."
      />

      {/* Tools network — n8n-style hub-and-spoke graph */}
      <section className="mx-auto max-w-6xl px-4 pb-4 pt-6 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Wire Them Into Your Workflow
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            You&apos;re the hub. <span className="text-gradient-brand">Connect anything.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            The graph below is fully live — drag any node, and drag from one
            connector dot to another to sketch the automation you&apos;d want
            built around these tools. It works like n8n: you wire it, we ship it.
          </p>
        </Reveal>
        <Reveal delay={0.25} className="mt-10">
          <ToolsNetworkBento />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-3 text-center font-mono text-[11px] text-muted">
            INTERACTIVE NETWORK · DRAG NODES · CONNECT ANY DOT TO ANY DOT
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {SECTIONS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} y={20} blur={12}>
              <div className="bento-card h-full rounded-2xl p-5 spotlight-card group relative overflow-hidden">
                <s.icon size={24} strokeWidth={1.75} className="text-accent" />
                <h2 className="mt-3 font-display text-[15px] font-bold text-primary">{s.label}</h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-secondary">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Tool 1: AI Image Generator */}
      <section id="ai-image-generator" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-12 sm:px-6">
        <Reveal y={20} blur={14}>
          <div className="mb-6 flex items-center gap-3">
            <Sparkles size={22} strokeWidth={1.75} className="text-accent" />
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-primary">
              AI Image Generator
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.15} y={16} blur={10}>
          <AiImageGenerator />
        </Reveal>
      </section>

      {/* Tool 2: E-book vault */}
      <section id="ebook-vault" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-12 sm:px-6">
        <Reveal y={20} blur={14}>
          <div className="mb-6 flex items-center gap-3">
            <BookOpen size={22} strokeWidth={1.75} className="text-accent-emerald" />
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-primary">
              Engineering &amp; Growth E-Book Vault
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.15} y={16} blur={10}>
          <EbookVault />
        </Reveal>
      </section>

      {/* Tool 3: Image compressor */}
      <section id="image-optimizer" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-12 sm:px-6">
        <Reveal y={20} blur={14}>
          <div className="mb-6 flex items-center gap-3">
            <Zap size={22} strokeWidth={1.75} className="text-accent" />
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-primary">
              Image Optimizer &amp; WebP Converter
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.15} y={16} blur={10}>
          <ImageCompressor />
        </Reveal>
      </section>

      {/* Premium CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 text-center">
        <Reveal y={20} blur={14}>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent mb-4">
            / Need something custom?
          </p>
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-primary mb-6">
            These tools are just the beginning.
          </h3>
          <p className="text-body mb-8 max-w-2xl mx-auto">
            The same engines power our client builds. From $650 to $20,000 —
            fixed prices, 60-day maintenance warranty.
          </p>
          <a
            href="/services#quote"
            className="btn-premium inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-obsidian transition-all duration-300 hover:bg-cyan-400 hover:shadow-lg shadow-[0_0_28px_-6px_rgba(6,182,212,0.65)]"
          >
            Start Your Project →
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </Reveal>
      </section>
    </div>
  );
}
