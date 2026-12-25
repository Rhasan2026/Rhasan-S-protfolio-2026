"use client";

import {
  FileText,
  Search,
  PenTool,
  Globe,
  Cpu,
  Bot,
  ShieldCheck,
  Server,
  HeartHandshake,
} from "lucide-react";
import { motion } from "framer-motion";

const STAGES = [
  {
    id: "brief",
    icon: FileText,
    label: "Project Brief",
    sub: "Scope call + fixed-price quote",
    accent: "accent",
  },
  {
    id: "discovery",
    icon: Search,
    label: "Discovery",
    sub: "Domain, Cloudflare, schema design",
    accent: "accent",
  },
  {
    id: "design",
    icon: PenTool,
    label: "Design System",
    sub: "Obsidian tokens, bento layout, motion spec",
    accent: "accent",
  },
] as const;

const TRACKS = [
  {
    id: "web",
    icon: Globe,
    label: "Web Platform",
    sub: "Next.js 16 · React 19 · Prisma",
    chip: "TS",
    accent: "accent",
    color: "rgba(6,182,212,0.9)",
  },
  {
    id: "rust",
    icon: Cpu,
    label: "Rust / REA Core",
    sub: "Axum · Tokio · event bus agents",
    chip: "p95 < 5ms",
    accent: "accent-rust",
    color: "rgba(249,115,22,0.9)",
  },
  {
    id: "ai",
    icon: Bot,
    label: "AI / RAG Layer",
    sub: "pgvector hybrid + 26-model gateway",
    chip: "RAG",
    accent: "accent-indigo",
    color: "rgba(99,102,241,0.9)",
  },
] as const;

const LAUNCH = [
  {
    id: "qa",
    icon: ShieldCheck,
    label: "QA & Hardening",
    sub: "Type safety, Lighthouse 100, WAF",
    accent: "accent",
  },
  {
    id: "deploy",
    icon: Server,
    label: "Deploy",
    sub: "Docker · CI/CD · VPS or Vercel",
    badge: "LIVE",
    accent: "accent-emerald",
  },
  {
    id: "care",
    icon: HeartHandshake,
    label: "60-Day Care",
    sub: "Free maintenance warranty window",
    accent: "accent-emerald",
  },
] as const;

const accentRing: Record<string, string> = {
  accent: "ring-accent/30 bg-accent/10 text-accent",
  "accent-rust": "ring-accent-rust/30 bg-accent-rust/10 text-accent-rust",
  "accent-indigo": "ring-accent-indigo/30 bg-accent-indigo/10 text-accent-indigo",
  "accent-emerald":
    "ring-accent-emerald/30 bg-accent-emerald/10 text-accent-emerald",
};

export default function DeliveryPipeline() {
  return (
    <div className="relative w-full">
      {/* Linear vertical spine on mobile, horizontal on desktop */}
      <div className="flex flex-col gap-6">
        {/* Stage 1 — sequential vertical stack */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {STAGES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="bento-card relative overflow-hidden rounded-2xl p-5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${accentRing[s.accent]}`}
                  >
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-primary">{s.label}</p>
                    <p className="text-xs text-secondary">{s.sub}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Converge divider */}
        <div className="flex items-center gap-3 text-xs font-mono text-muted">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <span>3 parallel engineering tracks</span>
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        </div>

        {/* Stage 2 — three parallel tracks */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {TRACKS.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="bento-card relative overflow-hidden rounded-2xl p-5"
                style={{ borderTop: `2px solid ${t.color}` }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${accentRing[t.accent]}`}
                  >
                    <Icon size={18} />
                  </span>
                  <span className="rounded-full bg-foreground/[0.06] px-2 py-0.5 font-mono text-[10px] text-secondary">
                    {t.chip}
                  </span>
                </div>
                <p className="mt-3 text-sm font-semibold text-primary">{t.label}</p>
                <p className="text-xs text-secondary">{t.sub}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Converge divider */}
        <div className="flex items-center gap-3 text-xs font-mono text-muted">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <span>converge → harden → ship</span>
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        </div>

        {/* Stage 3 — sequential launch stack */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {LAUNCH.map((l, i) => {
            const Icon = l.icon;
            return (
              <motion.div
                key={l.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.4 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="bento-card relative overflow-hidden rounded-2xl p-5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${accentRing[l.accent]}`}
                  >
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-primary">{l.label}</p>
                      {"badge" in l && (l as { badge?: string }).badge && (
                        <span className="rounded-full bg-accent-emerald/15 px-2 py-0.5 font-mono text-[10px] font-bold text-accent-emerald">
                          {(l as { badge?: string }).badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-secondary">{l.sub}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
