import type { Metadata } from "next";
import FinalCta from "@/components/ui/FinalCta";
import { PageHero } from "@/components/dynamic/DynamicLayouts";
import { Reveal } from "@/components/dynamic/DynamicLayouts";
import { AiImageGenerator, EbookVault, ImageCompressor } from "@/components/tools/LazyTools";
import BentoPipeline, { type BentoStage } from "@/components/flow/BentoPipeline";
import { ImagePlus, BookOpen, Gauge, Workflow, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Free AI Tools, E-Books & WebP Optimizer",
  description: "Free WebP optimizer and AI image generator, plus the 2026 Full-Stack + RAG SaaS Architecture Playbook and two more engineering e-books.",
  alternates: { canonical: "/free-tools" },
  openGraph: {
    title: "RhasanStudio Free Tools | AI Image Generator, E-Books & WebP Optimizer",
    description:
      "Free AI image generation, engineering e-books and a browser WebP converter, no sign-up required.",
    url: "/free-tools",
  },
};

const SECTIONS = [
  {
    icon: ImagePlus,
    label: "Free AI Image Generator",
    desc: "Prompt it, style it, download the PNG, powered by the same multi-model gateway used in client SaaS builds.",
  },
  {
    icon: BookOpen,
    label: "Free Engineering & Growth E-Books",
    desc: "Three full-length PDFs: the 2026 RAG SaaS architecture playbook, SEO/GEO/AEO dominance, and high-performance Rust + Three.js engineering.",
  },
  {
    icon: Zap,
    label: "Browser Image Optimizer & WebP Converter",
    desc: "Batch-compress PNG/JPG to WebP entirely on your device, zero uploads, zero server cost, instant downloads.",
  },
];

const TOOL_STAGES: BentoStage[] = [
  { icon: ImagePlus, title: "AI Image Generator", href: "#ai-image-generator", text: "Prompt to a styled 1024px PNG in three aspect ratios, generated on demand.", output: "1024px PNG · 3 aspect ratios" },
  { icon: Gauge, title: "WebP Optimizer", href: "#image-optimizer", text: "On-device batch compression. Your images never leave the browser.", output: "On-device · Batch" },
  { icon: BookOpen, title: "E-Book Vault", href: "#ebook-vault", text: "Three production engineering playbooks as free PDFs, no account needed.", output: "3 PDFs · Free download" },
  { icon: Workflow, title: "Your workflow", full: true, text: "Wire any tool into production: an e-commerce catalog pipeline, your own website media workflow, or a client project built around you. Sketch it below, we ship it.", output: "Store · Your site · Client project" },
];

export default function FreeToolsPage() {
  return (
    <div className="bg-dot-grid">
      <PageHero
        eyebrow="/ Free Tools, No Sign-Up Required"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Free Tools", href: "/free-tools" },
        ]}
        title="Useful tools first."
        accentTitle="Pitches second."
        description="Free browser tools from the same studio behind $490+ client builds: generate product images with AI, compress images to WebP on-device (no uploads, no sign-up), and download three full-stack, RAG and SEO/GEO engineering playbooks."
      />

      {/* Tools network: n8n-style hub-and-spoke graph */}
      <section className="mx-auto max-w-6xl px-4 pb-4 pt-6 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Wire Them Into Your Workflow
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            You&apos;re the hub. <span className="text-gradient-brand">Connect anything.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            Start with any tool below: generate an image, compress a batch,
            or download an engineering e-book, then wire the output straight
            into your store, your site, or a client project.
          </p>
        </Reveal>
        <BentoPipeline layout="grid3" stages={TOOL_STAGES} />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {SECTIONS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className="bento-card h-full rounded-2xl p-5">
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
        <Reveal>
          <div className="mb-6 flex items-center gap-3">
            <ImagePlus size={22} strokeWidth={1.75} className="text-accent" />
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-primary">
              AI Image Generator
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <AiImageGenerator />
        </Reveal>
      </section>

      {/* Tool 2: E-book vault */}
      <section id="ebook-vault" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-12 sm:px-6">
        <Reveal>
          <div className="mb-6 flex items-center gap-3">
            <BookOpen size={22} strokeWidth={1.75} className="text-accent-emerald" />
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-primary">
              Engineering &amp; Growth E-Book Vault
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <EbookVault />
        </Reveal>
      </section>

      {/* Tool 3: Image compressor */}
      <section id="image-optimizer" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-12 sm:px-6">
        <Reveal>
          <div className="mb-6 flex items-center gap-3">
            <Zap size={22} strokeWidth={1.75} className="text-accent" />
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-primary">
              Image Optimizer &amp; WebP Converter
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <ImageCompressor />
        </Reveal>
      </section>
      <section aria-labelledby="tools-index-heading" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-12 sm:px-6">
        <div className="mb-6 flex items-center gap-3">
          <Gauge size={22} strokeWidth={1.75} className="text-accent" />
          <h2 id="tools-index-heading" className="font-display text-2xl font-extrabold tracking-[-0.02em] text-primary">
            What Each Free Tool Does
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="bento-card rounded-2xl p-5">
            <h3 className="font-display text-base font-bold text-primary">AI Image Generator</h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Turn a text prompt into a styled 1024px PNG in three aspect ratios, generated on demand
              through the same model gateway used in client SaaS builds. No sign-up required.
            </p>
          </div>
          <div className="bento-card rounded-2xl p-5">
            <h3 className="font-display text-base font-bold text-primary">WebP Image Optimizer</h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Batch-compress PNG and JPG images to WebP entirely on your device. Files never leave
              the browser, there are no uploads and no server cost, and downloads are instant.
            </p>
          </div>
          <div className="bento-card rounded-2xl p-5">
            <h3 className="font-display text-base font-bold text-primary">Engineering E-Book Vault</h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Three production playbooks as free PDFs: the Full-Stack + RAG SaaS Architecture
              Playbook, Rust and Three.js Web Engineering, and SEO/GEO/AEO Dominance.
            </p>
          </div>
        </div>
      </section>
      <FinalCta />
    </div>
  );
}
