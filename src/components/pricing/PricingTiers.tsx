"use client";

import { motion } from "framer-motion";
import { Check, ArrowUpRight, Zap } from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce } from "@/components/dynamic/DynamicLayouts";

const TIERS = [
  {
    id: "starter",
    name: "Starter Launchpad",
    price: "$650 – $1,800",
    accent: "text-accent",
    border: "hover:border-accent/50",
    features: [
      "High-converting website or 3D Three.js landing page",
      "Domain + SSL + hosting setup",
      "Full technical SEO / GEO / AEO",
      "Analytics & conversion tracking",
      "2 months free maintenance",
    ],
  },
  {
    id: "growth",
    name: "Growth Full-Stack Web App",
    price: "$1,800 – $5,500",
    accent: "text-accent",
    border: "hover:border-accent/50",
    features: [
      "Next.js 16 + TypeScript (strict)",
      "Prisma ORM + Supabase PostgreSQL",
      "Role-Based Access Control (RBAC)",
      "Stripe / payment gateways + admin dashboard",
      "CI/CD pipeline + 2 months free maintenance",
    ],
  },
  {
    id: "ai",
    name: "AI, RAG & Lead-Gen SaaS",
    price: "$5,500 – $12,000",
    accent: "text-accent-indigo",
    border: "hover:border-accent-indigo/50",
    features: [
      "Multi-tenant SaaS architecture",
      "pgvector RAG pipeline with citation grounding",
      "Multi-LLM gateway (OpenAI / DeepSeek / Gemini / Groq)",
      "Automated lead scraper & B2B enrichment",
      "Usage-based billing + 2 months free maintenance",
    ],
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise Rust + Full-Stack Ecosystem",
    price: "$12,000 – $20,000",
    accent: "text-accent-rust",
    border: "hover:border-accent-rust/50",
    features: [
      "High-concurrency Rust / FastAPI microservices",
      "Docker orchestration + Cloudflare Edge",
      "Programmatic SEO (1,000+ pages)",
      "Optional PySide6 desktop client",
      "2 months priority SLA maintenance",
    ],
  },
];

export default function PricingTiers() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="grid gap-4 md:grid-cols-2"
    >
      {TIERS.map((t) => (
        <motion.article
          key={t.id}
          variants={fadeUp}
          className={`bento-card relative flex flex-col rounded-2xl p-6 ${t.border} ${
            t.featured ? "ring-1 ring-accent-indigo/40" : ""
          }`}
        >
          {t.featured && (
            <span className="absolute -top-2.5 right-5 flex items-center gap-1 rounded-full bg-accent-indigo px-2.5 py-1 font-mono text-[10px] font-bold text-white">
              <Zap size={11} strokeWidth={2.5} /> MOST POPULAR
            </span>
          )}
          <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-primary">
            {t.name}
          </h3>
          <p className={`mt-1.5 font-mono text-xl font-bold ${t.accent}`}>{t.price}</p>
          <ul className="mt-5 flex-1 space-y-2.5">
            {t.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-secondary">
                <Check size={16} strokeWidth={2.2} className={`mt-0.5 shrink-0 ${t.accent}`} />
                {f}
              </li>
            ))}
          </ul>
          <a
            href="#quote"
            className={`mt-6 inline-flex items-center justify-between gap-2 rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm font-semibold text-primary transition-colors duration-200 ${t.border} group`}
          >
            Configure this tier
            <ArrowUpRight size={15} strokeWidth={2.2} className="text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.article>
      ))}
    </motion.div>
  );
}
