"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOnce } from "@/components/dynamic/DynamicLayouts";
import SystemBlueprintSvg from "@/components/architecture/SystemBlueprintSvg";
import { RustSystemsIcon, ReaEngineIcon, FullStackIcon, RagPipelineIcon } from "@/components/brand/ServiceIcons";
import { ShieldCheck, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const PILLARS = [
  {
    icon: RustSystemsIcon,
    title: "High-Concurrency Rust & REA Core",
    tech: "Rust (Axum, Tokio, WebAssembly) + REA Event-Driven Agents",
    value: "Sub-5ms API response times, memory-safe multithreaded execution, live WebSocket telemetry and automated recommendation routing pipelines.",
    accent: "group-hover:border-accent-rust/50",
    iconWrap: "group-hover:shadow-[0_0_24px_-8px_rgba(249,115,22,0.4)]",
  },
  {
    icon: FullStackIcon,
    title: "Full-Stack & Database Layer",
    tech: "Next.js 16, TypeScript, Prisma ORM, Supabase PostgreSQL (pgvector)",
    value: "End-to-end type safety, Row-Level Security (RBAC), automated schema migrations and zero-downtime connection pooling.",
    accent: "group-hover:border-accent/50",
    iconWrap: "group-hover:shadow-[0_0_24px_-8px_rgba(6,182,212,0.4)]",
  },
  {
    icon: RagPipelineIcon,
    title: "AI/RAG & Lead-Gen Engine",
    tech: "Python FastAPI, pgvector HNSW, Multi-LLM Gateway",
    value: "Accurate semantic search with citation grounding, automated B2B lead enrichment and metered SaaS billing via Stripe.",
    accent: "group-hover:border-accent-indigo/50",
    iconWrap: "group-hover:shadow-[0_0_24px_-8px_rgba(99,102,241,0.4)]",
  },
  {
    icon: ReaEngineIcon,
    title: "DevOps, Hosting & Maintenance SLA",
    tech: "Docker, GitHub Actions CI/CD, Cloudflare DNS/WAF, Linux VPS / Vercel",
    value: "Automated staging previews, daily encrypted database backups, SSL/domain provisioning and 2 months free post-launch maintenance.",
    accent: "group-hover:border-accent-emerald/50",
    iconWrap: "group-hover:shadow-[0_0_24px_-8px_rgba(16,185,129,0.4)]",
  },
];

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="border-y border-border-subtle bg-card/30">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.p variants={fadeUp} className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Live Architecture
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-[-0.03em] text-primary sm:text-4xl"
          >
            Enterprise-grade engineering, proven in the blueprint.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            Every build follows this multi-layer system — the same rigor Fortune-500
            infrastructure teams pay for, delivered at agency speed.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10">
            <SystemBlueprintSvg />
          </motion.div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {PILLARS.map((p) => (
              <motion.div
                key={p.title}
                variants={fadeUp}
                className={`bento-card group rounded-2xl p-5 ${p.accent}`}
              >
                <div className="flex items-start gap-4">
                  <span className={`inline-flex shrink-0 rounded-xl border border-border-subtle bg-elevated p-2.5 transition-shadow duration-300 ${p.iconWrap}`}>
                    <p.icon size={30} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold tracking-[-0.01em] text-primary">
                      {p.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] leading-relaxed text-muted">{p.tech}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-secondary">{p.value}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-accent-emerald/25 bg-accent-emerald/5 p-5">
            <p className="flex items-center gap-2.5 text-sm font-semibold text-primary">
              <ShieldCheck size={18} strokeWidth={1.75} className="text-accent-emerald" />
              Every layer covered by the 60-day free maintenance warranty.
            </p>
            <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-cyan-300">
              See software tiers &amp; calculator <ArrowUpRight size={15} strokeWidth={2.2} />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
