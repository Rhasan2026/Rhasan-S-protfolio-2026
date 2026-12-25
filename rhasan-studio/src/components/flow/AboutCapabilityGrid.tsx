"use client";

import { motion } from "framer-motion";
import { User, MonitorSmartphone, Cpu, Database, CloudCog, Code2, Sparkles, Server } from "lucide-react";

const CLUSTERS = [
  { id: "fe", label: "Frontend & 3D", icon: MonitorSmartphone, accent: "accent", chips: ["Next.js 16", "React 19", "Three.js / R3F", "60fps scenes"] },
  { id: "be", label: "Backend & Systems", icon: Cpu, accent: "accent-rust", chips: ["Rust + Axum", "Tokio", "Python FastAPI", "p95 < 5ms"] },
  { id: "ai", label: "Database & AI", icon: Database, accent: "accent-indigo", chips: ["PostgreSQL + pgvector", "HNSW", "RAG Pipelines", "26 models"] },
  { id: "ops", label: "DevOps & Search", icon: CloudCog, accent: "accent-emerald", chips: ["Docker + CI/CD", "Cloudflare WAF", "SEO / GEO / AEO", "Schema + sitemaps"] },
];

export default function AboutCapabilityGrid() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
          <User size={20} strokeWidth={2} />
        </div>
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">/ Architect Capability Map</p>
          <h3 className="font-display text-xl font-bold text-primary">Rakibul Hasan — Founder & Lead Architect</h3>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {CLUSTERS.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="bento-card rounded-2xl p-5"
            >
              <div className="flex items-center gap-3">
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg bg-${c.accent}/10 text-${c.accent}`}>
                  <Icon size={17} strokeWidth={2} />
                </div>
                <h4 className="text-[14px] font-semibold text-primary">{c.label}</h4>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {c.chips.map((chip) => (
                  <span key={chip} className="rounded-full border border-border-subtle bg-elevated/60 px-3 py-1 font-mono text-[11px] text-secondary">
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { icon: Code2, label: "26+ LLM Models", sub: "RAG + multi-LLM orchestration" },
          { icon: Server, label: "p95 < 5ms", sub: "Rust + Axum microservices" },
          { icon: Sparkles, label: "60fps 3D", sub: "Three.js / R3F scenes" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bento-card rounded-xl p-4 text-center">
              <Icon size={18} className="mx-auto text-accent" />
              <p className="mt-2 font-mono text-[12px] font-bold text-primary">{s.label}</p>
              <p className="mt-1 text-[11px] text-muted">{s.sub}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}