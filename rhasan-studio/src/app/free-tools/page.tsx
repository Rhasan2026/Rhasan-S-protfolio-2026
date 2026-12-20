import type { Metadata } from "next";
import AiImageGenerator from "@/components/tools/AiImageGenerator";
import EbookVault from "@/components/tools/EbookVault";
import ImageCompressor from "@/components/tools/ImageCompressor";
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
      {/* Page hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
          / Free Tools — No Sign-Up Required
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] text-primary sm:text-5xl">
          Useful tools first. <span className="text-gradient-brand">Pitches second.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-secondary">
          The same engines that power our client platforms — unlocked for free.
          If they save you time, imagine what a full build would do.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {SECTIONS.map((s) => (
            <li key={s.label} className="bento-card rounded-2xl p-5">
              <s.icon size={24} strokeWidth={1.75} className="text-accent" />
              <h2 className="mt-3 font-display text-[15px] font-bold text-primary">{s.label}</h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-secondary">{s.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Tool 1: AI Image Generator */}
      <section id="ai-image-generator" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-center gap-3">
          <Sparkles size={22} strokeWidth={1.75} className="text-accent" />
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-primary">
            AI Image Generator
          </h2>
        </div>
        <AiImageGenerator />
      </section>

      {/* Tool 2: E-book vault */}
      <section id="ebook-vault" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-center gap-3">
          <BookOpen size={22} strokeWidth={1.75} className="text-accent-emerald" />
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-primary">
            Engineering &amp; Growth E-Book Vault
          </h2>
        </div>
        <EbookVault />
      </section>

      {/* Tool 3: Image compressor */}
      <section id="image-optimizer" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-12 sm:px-6">
        <div className="mb-6 flex items-center gap-3">
          <Zap size={22} strokeWidth={1.75} className="text-accent" />
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-primary">
            Image Optimizer &amp; WebP Converter
          </h2>
        </div>
        <ImageCompressor />
      </section>
    </div>
  );
}
