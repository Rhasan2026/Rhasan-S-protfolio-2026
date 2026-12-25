"use client";

import { useRef, type MouseEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CloudCog } from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce } from "@/components/dynamic/DynamicLayouts";
import {
  RustSystemsIcon,
  FullStackIcon,
  RagPipelineIcon,
  ThreeJsIcon,
  SeoGrowthIcon,
  StudioIcon,
} from "@/components/brand/ServiceIcons";

/**
 * Bento card with a mouse-tracking radial spotlight (350px, cyan 12% —
 * rust 12% for Rust systems cards).
 */
function SpotlightCard({
  href,
  className = "",
  rust = false,
  children,
  label,
}: {
  href: string;
  className?: string;
  rust?: boolean;
  children: React.ReactNode;
  label: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={onMouseMove}
      aria-label={label}
      className={`bento-card spotlight-card ${rust ? "bento-card-rust" : ""} group relative block overflow-hidden rounded-2xl p-6 ${className}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(350px circle at var(--mx, 50%) var(--my, 50%), ${
            rust ? "rgba(249,115,22,0.12)" : "rgba(6,182,212,0.12)"
          }, transparent 70%)`,
        }}
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </Link>
  );
}

const CARD_LINK = "mt-auto inline-flex items-center gap-1.5 pt-5 text-[13px] font-semibold text-secondary transition-colors group-hover:text-accent";

export default function BentoCapabilities() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <motion.p variants={fadeUp} className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
          / Capabilities
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-[-0.03em] text-primary sm:text-4xl"
        >
          One team. Six engineering pillars.
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
          Every pillar is delivered production-grade — typed end to end, monitored,
          documented and covered by the 60-day free maintenance warranty.
        </motion.p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 — 2 col: Full-Stack SaaS */}
          <SpotlightCard href="/services" className="sm:col-span-2" label="Full-stack SaaS, web apps and portals">
            <div className="flex items-start justify-between gap-4">
              <FullStackIcon size={44} />
              <ArrowUpRight size={18} strokeWidth={1.75} className="text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-primary">
              Full-Stack SaaS, Web Apps &amp; Portals
            </h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-secondary">
              Next.js 16 with React 19 Server Components, strict TypeScript, Prisma ORM
              and Supabase PostgreSQL. RBAC multi-tenancy, Stripe billing, admin
              dashboards and CI/CD pipelines that ship on day one.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Next.js 16", "TypeScript", "Prisma ORM", "Supabase", "Stripe", "RBAC"].map((t) => (
                <span key={t} className="rounded-lg border border-border-subtle bg-elevated px-2.5 py-1 font-mono text-[11px] text-secondary">
                  {t}
                </span>
              ))}
            </div>
            <span className={CARD_LINK}>Explore software tiers →</span>
          </SpotlightCard>

          {/* Card 2 — Rust & FastAPI (rust variant) */}
          <SpotlightCard href="/services" rust label="Rust and FastAPI high-speed backends">
            <div className="flex items-start justify-between gap-4">
              <RustSystemsIcon size={44} />
              <ArrowUpRight size={18} strokeWidth={1.75} className="text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-rust" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-primary">
              Rust &amp; FastAPI High-Speed Backends
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Memory-safe microservices, CLI tools and WebAssembly workers — with
              sub-5ms latency under real concurrency.
            </p>
            <span className={`mt-4 inline-flex items-center gap-2 self-start rounded-lg border border-accent-rust/30 bg-accent-rust/10 px-2.5 py-1 font-mono text-[11px] text-accent-rust`}>
              &lt;5ms Rust API
            </span>
            <span className={`${CARD_LINK} group-hover:text-accent-rust`}>Engineer the core →</span>
          </SpotlightCard>

          {/* Card 3 — AI Agents, RAG & Lead-Gen */}
          <SpotlightCard href="/services" label="AI agents, RAG and lead generation SaaS">
            <div className="flex items-start justify-between gap-4">
              <RagPipelineIcon size={44} />
              <ArrowUpRight size={18} strokeWidth={1.75} className="text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-primary">
              AI Agents, RAG &amp; Lead-Gen SaaS
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              pgvector hybrid retrieval with citation grounding, custom knowledge bases
              and automated B2B lead enrichment.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["pgvector", "26+ LLMs", "FastAPI"].map((t) => (
                <span key={t} className="rounded-lg border border-border-subtle bg-elevated px-2.5 py-1 font-mono text-[11px] text-secondary">
                  {t}
                </span>
              ))}
            </div>
            <span className={CARD_LINK}>Build the pipeline →</span>
          </SpotlightCard>

          {/* Card 4 — Three.js 3D */}
          <SpotlightCard href="/services" label="Three.js 3D interactive web experiences">
            <div className="flex items-start justify-between gap-4">
              <ThreeJsIcon size={44} />
              <ArrowUpRight size={18} strokeWidth={1.75} className="text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-primary">
              Three.js 3D Interactive Web
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              WebGL product configurators, shader backgrounds and interactive
              storytelling — at a locked 60fps with Lighthouse 99+.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Three.js", "WebGL", "R3F", "60fps"].map((t) => (
                <span key={t} className="rounded-lg border border-border-subtle bg-elevated px-2.5 py-1 font-mono text-[11px] text-secondary">
                  {t}
                </span>
              ))}
            </div>
            <span className={CARD_LINK}>Enter the third dimension →</span>
          </SpotlightCard>

          {/* Card 5 — DevOps, Domain & Cloud */}
          <SpotlightCard href="/services" label="DevOps, domain and cloud setup">
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-elevated">
                <CloudCog size={26} strokeWidth={1.75} className="text-accent" />
              </span>
              <ArrowUpRight size={18} strokeWidth={1.75} className="text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-primary">
              DevOps, Domain &amp; Cloud Setup
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Custom domains, Cloudflare DNS/WAF, Docker, Linux VPS and GitHub
              Actions CI/CD — provisioned and hardened for you.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Cloudflare", "Docker", "Linux VPS", "CI/CD"].map((t) => (
                <span key={t} className="rounded-lg border border-border-subtle bg-elevated px-2.5 py-1 font-mono text-[11px] text-secondary">
                  {t}
                </span>
              ))}
            </div>
            <span className={CARD_LINK}>Ship with confidence →</span>
          </SpotlightCard>

          {/* Card 6 — 2 col: SEO/GEO/AEO + Studio */}
          <SpotlightCard href="/growth" className="sm:col-span-2" label="SEO, GEO and AEO plus pro image studio">
            <div className="flex items-start justify-between gap-4">
              <span className="flex gap-3">
                <SeoGrowthIcon size={44} />
                <span aria-hidden className="w-px bg-border-subtle" />
                <StudioIcon size={44} />
              </span>
              <ArrowUpRight size={18} strokeWidth={1.75} className="text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-primary">
              SEO, GEO &amp; AEO + Pro Image Studio
            </h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-secondary">
              Rank in Google and get cited by ChatGPT, Gemini and Perplexity — then
              convert with high-volume e-commerce retouching at{" "}
              <span className="font-mono text-[12.5px] text-accent">$0.25/image</span>,
              hand-drawn clipping paths included.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Programmatic SEO", "JSON-LD Schema", "Clipping Path", "Ghost Mannequin", "$0.25/img"].map((t) => (
                <span key={t} className="rounded-lg border border-border-subtle bg-elevated px-2.5 py-1 font-mono text-[11px] text-secondary">
                  {t}
                </span>
              ))}
            </div>
            <span className={CARD_LINK}>Dominate every search surface →</span>
          </SpotlightCard>
        </div>
      </motion.div>
    </section>
  );
}
