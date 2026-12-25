"use client";

import { motion } from "framer-motion";
import { FileStack, Anchor, Braces, Gauge, Search, Bot, MessageSquareQuote, Mic } from "lucide-react";

const LAYERS = [
  { label: "SEO Layer", sub: "Rank pages in Google", icon: Search, accent: "accent", badge: "L1" },
  { label: "GEO Layer", sub: "Get cited by AI engines", icon: Bot, accent: "accent-indigo", badge: "L2" },
  { label: "AEO Layer", sub: "Own the answer boxes", icon: MessageSquareQuote, accent: "accent-emerald", badge: "L3" },
];
const INPUTS = [
  { label: "Answer-Ready Content", sub: "30 money questions, Q&A format", icon: FileStack, accent: "accent" },
  { label: "Entity Grounding", sub: "Consistent facts across the web", icon: Anchor, accent: "accent" },
  { label: "JSON-LD Schema", sub: "FAQPage · HowTo · Service", icon: Braces, accent: "accent" },
  { label: "Core Web Vitals 99+", sub: "Sub-second LCP · SSR/ISR", icon: Gauge, accent: "accent" },
];
const SURFACES = [
  { label: "Google SERP", sub: "Rankings · map pack · index", icon: Search, accent: "accent" },
  { label: "ChatGPT & Perplexity", sub: "Brand cited in synthesized answers", icon: Bot, accent: "accent-indigo" },
  { label: "Featured Snippets", sub: "Position zero + People Also Ask", icon: MessageSquareQuote, accent: "accent-emerald" },
  { label: "Voice Assistants", sub: "Verbatim answer lift", icon: Mic, accent: "accent-emerald" },
];

export default function SearchVisibilityBento() {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">/ Three Optimization Layers</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {LAYERS.map((l, i) => {
            const Icon = l.icon;
            return (
              <motion.div key={l.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.35 }} className="bento-card rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg bg-${l.accent}/10 text-${l.accent}`}><Icon size={17} strokeWidth={2} /></div>
                  <div>
                    <p className="text-[13px] font-semibold text-primary">{l.label}</p>
                    <p className="text-[11px] text-muted">{l.sub}</p>
                  </div>
                </div>
                <span className={`mt-3 inline-block rounded-full border border-${l.accent}/30 bg-${l.accent}/10 px-2 py-0.5 font-mono text-[10px] font-bold text-${l.accent}`}>{l.badge}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">/ Engineered Inputs</p>
          <div className="mt-3 grid gap-3">
            {INPUTS.map((x, i) => {
              const Icon = x.icon;
              return (
                <motion.div key={x.label} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.3 }} className="bento-card rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent"><Icon size={15} strokeWidth={2} /></div>
                    <div>
                      <p className="text-[13px] font-semibold text-primary">{x.label}</p>
                      <p className="text-[11px] text-muted">{x.sub}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">/ Surfaces That Convert</p>
          <div className="mt-3 grid gap-3">
            {SURFACES.map((x, i) => {
              const Icon = x.icon;
              return (
                <motion.div key={x.label} initial={{ opacity: 0, x: 8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.3 }} className="bento-card rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-${x.accent}/10 text-${x.accent}`}><Icon size={15} strokeWidth={2} /></div>
                    <div>
                      <p className="text-[13px] font-semibold text-primary">{x.label}</p>
                      <p className="text-[11px] text-muted">{x.sub}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}