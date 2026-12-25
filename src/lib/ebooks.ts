/**
 * E-book catalog — single source of truth.
 * Consumed by the EbookVault UI (src/components/tools/EbookVault.tsx) and
 * mirrored into the `Ebook` table by prisma/seed.ts. The slugs must stay in
 * sync with EBOOK_SLUGS in src/lib/actions.ts (download logging enum).
 */
export type Ebook = {
  slug: string;
  title: string;
  subtitle: string;
  accent: string;
  border: string;
  toc: string[];
};

export const EBOOKS: Ebook[] = [
  {
    slug: "fullstack-rag-saas-playbook",
    title: "The 2026 Full-Stack + RAG SaaS Architecture Playbook",
    subtitle: "Next.js, Prisma, Supabase pgvector",
    accent: "text-accent",
    border: "hover:border-accent/50",
    toc: [
      "Why Full-Stack + RAG is the 2026 default stack",
      "The layered reference architecture",
      "Designing the pgvector layer the right way",
      "The multi-LLM gateway pattern",
      "Prisma + Supabase production rules",
      "Evaluation, guardrails & quality",
      "Shipping & the 60-day maintenance mindset",
      "Your 30-day implementation roadmap",
    ],
  },
  {
    slug: "seo-geo-aeo-dominance",
    title: "SEO, GEO & AEO Dominance",
    subtitle: "Ranking in Google & AI search engines",
    accent: "text-accent-emerald",
    border: "hover:border-accent-emerald/50",
    toc: [
      "The three-layer search universe of 2026",
      "Technical SEO foundations (score 99+)",
      "GEO: how AI engines decide to cite you",
      "AEO: winning snippets & voice",
      "Programmatic SEO at scale",
      "Measurement: what to track in 2026",
      "The 90-day dominance plan",
    ],
  },
  {
    slug: "rust-threejs-web-engineering",
    title: "High-Performance Web Engineering",
    subtitle: "Pairing Rust & Three.js with Next.js",
    accent: "text-accent-indigo",
    border: "hover:border-accent-indigo/50",
    toc: [
      "Why Rust + Next.js belong in one stack",
      "The Axum + Tokio service blueprint",
      "REA: real-time event & recommendation agents",
      "WebAssembly: Rust in the browser",
      "Three.js: 60fps with a Lighthouse budget",
      "A reference deployment",
      "When NOT to use Rust (honest engineering)",
    ],
  },
];
