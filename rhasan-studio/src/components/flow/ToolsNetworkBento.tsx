"use client";

import { motion } from "framer-motion";
import { User, Sparkles, BookOpen, Zap, Store, Globe, Briefcase } from "lucide-react";

const HUB = { label: "You", sub: "Start here — pick any tool", icon: User, accent: "accent" };
const TOOLS = [
  { label: "AI Image Generator", sub: "Prompt → styled 1024px PNG", icon: Sparkles, accent: "accent-indigo" },
  { label: "E-Book Vault", sub: "3 engineering PDFs, free", icon: BookOpen, accent: "accent-emerald" },
  { label: "WebP Optimizer", sub: "On-device batch compression", icon: Zap, accent: "accent" },
];
const OUTCOMES = [
  { label: "E-Commerce Store", sub: "Amazon · Shopify catalogs", icon: Store, accent: "accent" },
  { label: "Your Website", sub: "Optimized media pipeline", icon: Globe, accent: "accent" },
  { label: "Client Project", sub: "Sketch it → we build it", icon: Briefcase, accent: "accent-rust" },
];

export default function ToolsNetworkBento() {
  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-4">
        <div className="bento-card rounded-2xl p-4 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <User size={18} strokeWidth={2} />
          </div>
          <p className="mt-2 text-[13px] font-semibold text-primary">{HUB.label}</p>
          <p className="text-[11px] text-muted">{HUB.sub}</p>
        </div>
        {TOOLS.map((t, i) => {
          const Icon = t.icon;
          return (
            <motion.div key={t.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.35 }} className="bento-card rounded-2xl p-4 text-center">
              <div className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-${t.accent}/10 text-${t.accent}`}>
                <Icon size={18} strokeWidth={2} />
              </div>
              <p className="mt-2 text-[13px] font-semibold text-primary">{t.label}</p>
              <p className="text-[11px] text-muted">{t.sub}</p>
            </motion.div>
          );
        })}
      </div>
      <div>
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">/ Where These Tools Pay Off</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {OUTCOMES.map((o, i) => {
            const Icon = o.icon;
            return (
              <motion.div key={o.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.35 }} className="bento-card rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg bg-${o.accent}/10 text-${o.accent}`}><Icon size={17} strokeWidth={2} /></div>
                  <div>
                    <p className="text-[13px] font-semibold text-primary">{o.label}</p>
                    <p className="text-[11px] text-muted">{o.sub}</p>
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