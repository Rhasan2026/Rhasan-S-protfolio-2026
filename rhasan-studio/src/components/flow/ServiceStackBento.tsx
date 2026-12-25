"use client";

import { motion } from "framer-motion";
import { Globe, Cpu, Bot, Boxes, Server, SearchCode } from "lucide-react";

const TIERS = [
  { label: "Starter Launchpad", sub: "Marketing site · landing pages", accent: "accent" },
  { label: "Growth Full-Stack Web App", sub: "Dashboards · auth · database", accent: "accent-rust" },
  { label: "AI, RAG & Lead-Gen SaaS", sub: "Retrieval · multi-LLM · citations", accent: "accent-indigo" },
  { label: "Enterprise Rust Ecosystem", sub: "REA event bus · microservices", accent: "accent-emerald" },
];
const MODULES = [
  { label: "Next.js 16 App", sub: "App Router · React 19 · SSR/ISR", icon: Globe, accent: "accent" },
  { label: "Rust API Core", sub: "Axum · Tokio · WASM processors", icon: Cpu, accent: "accent-rust" },
  { label: "RAG Pipeline", sub: "pgvector HNSW · rerank · citations", icon: Bot, accent: "accent-indigo" },
  { label: "Three.js Experience", sub: "R3F scenes · shaders · 60fps", icon: Boxes, accent: "accent-indigo" },
  { label: "DevOps Setup", sub: "Docker · CI/CD · Cloudflare WAF", icon: Server, accent: "accent-emerald" },
  { label: "SEO / GEO / AEO", sub: "Schema · sitemaps · AI citations", icon: SearchCode, accent: "accent-emerald" },
];

export default function ServiceStackBento() {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">/ Price Tiers</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TIERS.map((t, i) => (
            <motion.div key={t.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.35 }} className="bento-card rounded-2xl p-4">
              <p className={`font-mono text-[11px] font-bold text-${t.accent}`}>{t.label}</p>
              <p className="mt-1 text-[12px] text-secondary">{t.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <div>
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">/ Engineering Modules</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div key={m.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.35 }} className="bento-card rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg bg-${m.accent}/10 text-${m.accent}`}>
                    <Icon size={17} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-primary">{m.label}</p>
                    <p className="text-[11px] text-muted">{m.sub}</p>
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