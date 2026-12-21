/**
 * Programmatic SEO catalog — long-tail solution landing pages.
 * Each entry compiles into a fully static /solutions/[slug] page with its own
 * metadata, Service + FAQPage JSON-LD and internal links (GEO/AEO grounding).
 */

export type Solution = {
  slug: string;
  keyword: string;
  h1: string;
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; body: string }[];
  faqs: { q: string; a: string }[];
  primaryCta: { href: string; label: string };
  services: string[];
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "nextjs-development-agency",
    keyword: "Next.js development agency",
    h1: "Next.js Development Agency for Production SaaS & Web Apps",
    title: "Next.js Development Agency — Production SaaS from $1,800",
    description:
      "A Next.js 16 development agency shipping React 19, TypeScript-strict SaaS platforms with Prisma ORM, Supabase PostgreSQL, RBAC and Stripe billing — fixed prices and a 60-day free maintenance warranty.",
    intro:
      "Most Next.js agencies stop at the demo. We ship the production system: typed end to end, deployed on your own domain with Cloudflare WAF, monitored, and covered by a 60-day free maintenance warranty. Fixed prices from $1,800 to $20,000 — no hourly surprises.",
    sections: [
      {
        heading: "What we build with Next.js",
        body: "Multi-tenant SaaS platforms, customer portals, admin dashboards, marketing sites with programmatic SEO, and 3D product experiences with Three.js. Every build uses the App Router, React Server Components and strict TypeScript so the codebase stays maintainable long after launch.",
      },
      {
        heading: "The production stack behind every app",
        body: "Next.js 16 + React 19 + Tailwind CSS on the frontend, Prisma ORM with Supabase PostgreSQL for data, Zod-validated server actions, Stripe metered billing, and GitHub Actions CI/CD deploying through Docker to a hardened Linux VPS or Vercel.",
      },
      {
        heading: "Why clients stay after launch",
        body: "You own 100% of the code, hosted in your Git repositories, with architecture documentation and a 60-day free maintenance window covering bug fixes, uptime monitoring, dependency security patches and minor tweaks. Growth-tier builds add role-based access control, admin dashboards and analytics.",
      },
    ],
    faqs: [
      {
        q: "How much does a Next.js development project cost?",
        a: "Fixed-price Next.js builds range from $650 for a high-converting landing page to $20,000 for an enterprise full-stack ecosystem. Most production SaaS web apps land in the $1,800–$5,500 Growth tier.",
      },
      {
        q: "How long does a Next.js SaaS build take?",
        a: "A landing page ships in about 2 weeks; a full-stack web app with RBAC, Stripe and an admin dashboard typically ships in 4–6 weeks including testing and deployment.",
      },
      {
        q: "Do you provide maintenance after launch?",
        a: "Yes — every tier includes 60 days of free maintenance: bug fixes, uptime monitoring, dependency security patches and minor tweaks. Enterprise builds extend this with a priority SLA.",
      },
    ],
    primaryCta: { href: "/services#quote", label: "Scope your Next.js build" },
    services: ["Next.js 16", "React 19", "TypeScript strict", "Prisma ORM", "Supabase", "Stripe", "RBAC", "CI/CD"],
  },
  {
    slug: "rust-api-development-services",
    keyword: "Rust API development services",
    h1: "Rust API Development Services — Sub-5ms p95 Backends",
    title: "Rust API Development — Axum/Tokio Microservices from $1,500",
    description:
      "Rust API development services: memory-safe Axum/Tokio microservices, WebAssembly image processors and real-time event systems benchmarked at sub-5ms p95 latency under real concurrency.",
    intro:
      "When Node.js or Python becomes the bottleneck, Rust removes it. We engineer Axum/Tokio microservices, CLI tools and WebAssembly modules with real load-test evidence — p50 1.9ms, p95 4.6ms under 200 concurrent connections — not marketing numbers.",
    sections: [
      {
        heading: "Where Rust earns its place",
        body: "High-concurrency recommendation engines, REA real-time event buses, image and video processing pipelines, WebAssembly modules for the browser, and CLI tooling for your engineering team. We are honest about when NOT to use Rust — a standard CRUD API on Next.js server actions is often the better investment.",
      },
      {
        heading: "Architecture you can audit",
        body: "Axum handlers behind a typed domain layer, Tokio multi-threaded runtime with backpressure, sqlx/Prisma-compatible data access, structured tracing with OpenTelemetry export, and wrk/criterion load tests committed to the repository so the numbers are reproducible.",
      },
      {
        heading: "Delivery and handover",
        body: "Docker images with multi-stage builds, GitHub Actions pipelines, Cloudflare Edge configuration, and a 60-day free maintenance window — extended to a priority SLA on the Enterprise tier.",
      },
    ],
    faqs: [
      {
        q: "What latency can a Rust API realistically achieve?",
        a: "Our reference REA engine sustains p50 1.9ms and p95 4.6ms at 200 concurrent connections with zero errors on a modest VPS. Real numbers depend on your data layer, and we publish the load-test harness with the code.",
      },
      {
        q: "Can Rust be combined with an existing Next.js app?",
        a: "Yes — the common pattern is Next.js for the product surface and Rust behind an internal API for hot paths. We integrate the two with typed clients and shared OpenAPI contracts.",
      },
      {
        q: "How much does a Rust microservice cost?",
        a: "A production Rust microservice starts at $1,500 as an add-on or $12,000 as part of the Enterprise Rust + Full-Stack Ecosystem tier, including Docker orchestration and CI/CD.",
      },
    ],
    primaryCta: { href: "/services#quote", label: "Engineer the Rust core" },
    services: ["Rust", "Axum", "Tokio", "WebAssembly", "Docker", "OpenTelemetry", "Load testing"],
  },
  {
    slug: "rag-pipeline-development",
    keyword: "RAG pipeline development company",
    h1: "RAG Pipeline Development with pgvector Hybrid Retrieval",
    title: "RAG Pipeline Development — pgvector Hybrid Retrieval from $2,000",
    description:
      "RAG pipeline development company: pgvector HNSW hybrid retrieval, reranking, citation grounding and a 26-model LLM gateway — production RAG SaaS with usage billing, built from $5,500.",
    intro:
      "A RAG demo is a weekend project; a RAG product is an architecture. We build pgvector-backed pipelines with hybrid retrieval, reranking and citation grounding — the difference between answers your users trust and answers that hallucinate. Included in every AI SaaS tier from $5,500.",
    sections: [
      {
        heading: "The retrieval layer done right",
        body: "PostgreSQL pgvector with HNSW indexes, hybrid semantic + keyword retrieval, chunking strategies tuned per document type, and reranking so the top-3 passages actually answer the question. Everything lives in Supabase PostgreSQL — one database for vectors, rows and analytics.",
      },
      {
        heading: "The 26-model LLM gateway",
        body: "Route each task to the right model across OpenAI, DeepSeek, Gemini, Groq and Anthropic with automatic fallback, per-task cost ceilings and response caching. Clients typically cut LLM spend 40–70% versus a single-vendor setup.",
      },
      {
        heading: "Trust is a feature",
        body: "Every answer ships with citations back to source passages, evaluation suites that score retrieval quality before deploy, and guardrails that refuse to answer outside the knowledge base.",
      },
    ],
    faqs: [
      {
        q: "Why pgvector instead of a dedicated vector database?",
        a: "pgvector keeps embeddings next to your relational data with row-level security, transactional consistency and zero extra infrastructure. For most SaaS workloads it outperforms separate vector stores on total cost and operational simplicity.",
      },
      {
        q: "How much does a production RAG pipeline cost?",
        a: "A custom RAG pipeline starts at $2,000 as an add-on; a complete multi-tenant RAG SaaS platform with the LLM gateway and usage billing runs $5,500–$12,000.",
      },
      {
        q: "How do you prevent hallucinations?",
        a: "Citation-grounded generation (answers must reference retrieved passages), evaluation gates in CI that fail the deploy on quality regressions, and refusal guardrails outside the knowledge base scope.",
      },
    ],
    primaryCta: { href: "/services#quote", label: "Build the RAG pipeline" },
    services: ["pgvector", "Supabase", "26+ LLM gateway", "Reranking", "Evaluations", "Usage billing"],
  },
  {
    slug: "ai-saas-development-company",
    keyword: "AI SaaS development company",
    h1: "AI SaaS Development Company — Multi-Tenant, Billing Included",
    title: "AI SaaS Development — Multi-Tenant Platforms from $5,500",
    description:
      "AI SaaS development company building multi-tenant platforms with pgvector RAG, multi-LLM routing, Stripe usage-based billing, RBAC and admin analytics — fixed-price builds from $5,500 to $12,000.",
    intro:
      "We build the AI SaaS you can actually sell: multi-tenancy with row-level security, metered Stripe billing, an admin analytics dashboard, and AI features backed by pgvector retrieval instead of raw prompts. Fixed price, fixed timeline, 60-day free maintenance.",
    sections: [
      {
        heading: "Multi-tenancy without leaks",
        body: "Supabase row-level security enforced at the database, tenant-scoped Prisma queries, per-tenant usage metering and quotas. Your customers' data stays isolated even under a bug.",
      },
      {
        heading: "Billing that matches AI economics",
        body: "Stripe metered billing wired to real usage events — generations, retrievals, API calls — with free tiers, overage handling and dunning. Margin stays visible per tenant from day one.",
      },
      {
        heading: "From code to customers",
        body: "Launch includes SEO/GEO/AEO foundations, programmatic landing pages for your niches, and conversion analytics. The 60-day maintenance window covers the turbulent first two months of real users.",
      },
    ],
    faqs: [
      {
        q: "What does an AI SaaS MVP cost?",
        a: "The AI, RAG & Lead-Gen SaaS tier runs $5,500–$12,000 depending on integrations — including multi-tenancy, RAG, the multi-LLM gateway, Stripe usage billing and an admin dashboard.",
      },
      {
        q: "Which LLM providers do you integrate?",
        a: "OpenAI, DeepSeek, Gemini, Anthropic, Groq and OpenRouter through one typed gateway with routing, fallback and per-task cost control — 26+ models in production.",
      },
      {
        q: "Who owns the code and infrastructure?",
        a: "You do — 100% of source code, IaC and documentation are handed over in your own repositories and cloud accounts.",
      },
    ],
    primaryCta: { href: "/services#quote", label: "Plan your AI SaaS" },
    services: ["Multi-tenant RBAC", "pgvector RAG", "Stripe metered billing", "26+ LLM routing", "Admin analytics"],
  },
  {
    slug: "threejs-3d-web-development",
    keyword: "Three.js 3D web development",
    h1: "Three.js 3D Web Development at a Locked 60fps",
    title: "Three.js 3D Web Development — WebGL Experiences from $900",
    description:
      "Three.js 3D web development: React Three Fiber product configurators, shader backgrounds and interactive storytelling at a locked 60fps with Lighthouse 99+ — 3D scenes from $900.",
    intro:
      "3D that impresses but drops frames kills conversions. Our rule is boring and strict: a locked 60fps on mid-range mobile, Lighthouse 99+, lazy-loaded scenes under Suspense, and draco-compressed assets. The wow stays; the jank goes.",
    sections: [
      {
        heading: "What we build",
        body: "WebGL product configurators, interactive data visualizations, shader-driven hero backgrounds, and scroll-told brand stories — all with React Three Fiber so the 3D layer integrates with your React 19 app instead of fighting it.",
      },
      {
        heading: "The performance budget",
        body: "Instanced meshes for particles, texture atlases, dpr capped at [1, 2], adaptive quality on low-end devices, and a CSS fallback that renders before the WebGL bundle loads. A 3D scene should never cost you your Core Web Vitals.",
      },
      {
        heading: "Where 3D pays for itself",
        body: "Product configurators lift add-to-cart rates, and interactive heroes hold attention on landing pages. We ship 3D as an add-on ($900) or as the centerpiece of a Starter Launchpad build ($650–$1,800).",
      },
    ],
    faqs: [
      {
        q: "Will a Three.js scene hurt my SEO?",
        a: "Not if engineered correctly — content stays server-rendered, the canvas is a progressive enhancement, and we hold Lighthouse 99+ on 3D pages as a hard delivery gate.",
      },
      {
        q: "How much does a custom 3D experience cost?",
        a: "A single interactive Three.js scene is $900 as an add-on; full 3D-led landing experiences run within the $650–$1,800 Starter Launchpad tier.",
      },
      {
        q: "Does 3D work on mobile?",
        a: "Yes — we cap device pixel ratio, use instanced geometry, degrade effects adaptively and provide a static fallback for very low-end devices.",
      },
    ],
    primaryCta: { href: "/services#quote", label: "Start the 3D build" },
    services: ["Three.js", "React Three Fiber", "GLSL shaders", "Draco compression", "60fps budget"],
  },
  {
    slug: "ecommerce-image-retouching-services",
    keyword: "e-commerce image retouching services",
    h1: "E-Commerce Image Retouching at $0.25 per Image",
    title: "E-Commerce Image Retouching — $0.25/image, 24h Turnaround",
    description:
      "E-commerce image retouching services: hand-drawn clipping paths from $0.25/image, color correction, ghost mannequin and jewelry masking — 2,000+ images/day capacity with a 3-image free trial.",
    intro:
      "Marketplace-ready product images at studio discipline: hand-drawn bezier paths (never auto-select), multi-layer color correction, and Amazon/Shopify output specs — with per-image pricing from $0.25 and a 3-image free trial delivered in 6 hours.",
    sections: [
      {
        heading: "Built for marketplace specs",
        body: "Pure white backgrounds (RGB 255), correct pixel dimensions, consistent exposure across catalogs, and ghost mannequin effects for apparel. Files pass Amazon, Shopify and eBay requirements the first time — free revisions until they do.",
      },
      {
        heading: "Volume without quality loss",
        body: "A senior retoucher plus a dedicated QA pass on every file, with 2,000+ images/day peak capacity. The same automated Python FastAPI delivery pipeline behind ClippingBD's enterprise workflow moves your batches in and out without email ping-pong.",
      },
      {
        heading: "Pricing that scales down as you scale up",
        body: "$0.25 clipping, $0.50 retouching, $0.85 ghost mannequin, $1.50 high-end jewelry and hair masking — with agency rate cards and volume discounts from 500 images/month.",
      },
    ],
    faqs: [
      {
        q: "How fast is the turnaround?",
        a: "Standard clipping and retouching orders are delivered within 24 hours (48h for ghost mannequin and jewelry). The free trial of 3 images arrives in about 6 hours.",
      },
      {
        q: "Can I test quality before committing?",
        a: "Yes — 3 images edited completely free in 6 hours via the trial form on the studio page. No card required.",
      },
      {
        q: "What does high-volume pricing look like?",
        a: "Per-image rates start at $0.25; from 500 images/month volume discounts apply — ask for the agency rate card and we'll tailor a monthly plan.",
      },
    ],
    primaryCta: { href: "/studio", label: "Get 3 free trial images" },
    services: ["Clipping path", "Ghost mannequin", "Color correction", "Jewelry masking", "FastAPI delivery"],
  },
  {
    slug: "technical-seo-audit-services",
    keyword: "technical SEO audit services",
    h1: "Technical SEO Audit Services That Fix, Not Just Report",
    title: "Technical SEO Audit Services — Core Web Vitals 99+",
    description:
      "Technical SEO audit services with implementation: Core Web Vitals 99+, dynamic sitemaps, SSR/ISR architecture, JSON-LD schema and programmatic long-tail pages — packages from $299.",
    intro:
      "An audit PDF changes nothing. We audit, then implement: Core Web Vitals fixed to 99+, schema gaps closed, sitemaps automated, and long-tail programmatic pages that compound traffic. Packages run $299–$950 with the fix work included.",
    sections: [
      {
        heading: "What the audit covers",
        body: "Crawlability and indexation, Core Web Vitals field data, render-blocking resources, metadata and canonical hygiene, internal link architecture, structured data validity, and AI-crawler access for GPTBot, ClaudeBot and PerplexityBot.",
      },
      {
        heading: "Implementation, not homework",
        body: "Fixes land directly in your codebase: SSR/ISR restructuring, image and font optimization, dynamic sitemap generation, JSON-LD schema deployment, and programmatic templates for scalable long-tail landing pages.",
      },
      {
        heading: "Measured against the scoreboard that matters",
        body: "We report against Lighthouse 100/100 targets and real Search Console data — impressions, clicks and AI-engine citations — not vanity scores.",
      },
    ],
    faqs: [
      {
        q: "What do technical SEO packages cost?",
        a: "Growth packages run $299–$950 depending on site size and scope, with implementation work included — not just a findings report.",
      },
      {
        q: "Do you fix the issues yourselves?",
        a: "Yes. Audits come with prioritized fixes implemented in your codebase, verified by before/after Core Web Vitals and crawl diagnostics.",
      },
      {
        q: "How long until results show?",
        a: "Core Web Vitals and snippet eligibility move within days of deployment; impressions and clicks typically trend within 2–6 weeks depending on crawl frequency.",
      },
    ],
    primaryCta: { href: "/growth", label: "Get the growth package" },
    services: ["Core Web Vitals", "JSON-LD schema", "Programmatic SEO", "SSR/ISR", "Search Console"],
  },
  {
    slug: "geo-generative-engine-optimization",
    keyword: "generative engine optimization agency",
    h1: "GEO Agency — Get Cited by ChatGPT, Gemini & Perplexity",
    title: "Generative Engine Optimization (GEO) — AI Search Citations",
    description:
      "Generative Engine Optimization agency: entity grounding, structured citations and schema-engineered content so ChatGPT, Gemini, Perplexity and Claude recommend your brand — GEO packages from $299.",
    intro:
      "Search is splitting in two: ten blue links and one AI answer. GEO makes your brand the cited source inside that answer — through entity grounding, structured citations, and content engineered the way retrieval models actually read.",
    sections: [
      {
        heading: "How AI engines decide who to cite",
        body: "Generative engines retrieve, then ground answers in entities they can verify: consistent schema, unambiguous naming, quotable statistics and pages that answer questions completely. We engineer all four.",
      },
      {
        heading: "The GEO implementation stack",
        body: "Entity-anchored JSON-LD (Organization, Person, Service, FAQPage), llms-friendly robots rules for GPTBot and PerplexityBot, citation-worthy content blocks with attributable data, and cross-reference consistency between your site, GitHub and profiles.",
      },
      {
        heading: "Measurement",
        body: "We track citation share across money prompts on ChatGPT, Perplexity, Gemini and Claude — brand mentioned vs. competitors — and report monthly movement.",
      },
    ],
    faqs: [
      {
        q: "What is GEO in one sentence?",
        a: "Generative Engine Optimization is the practice of making your brand the source that AI search engines retrieve, trust and cite inside their answers.",
      },
      {
        q: "How is GEO different from SEO?",
        a: "SEO ranks pages in link results; GEO wins citations inside generated answers. The two compound — strong technical SEO is a precondition for strong GEO.",
      },
      {
        q: "How long does GEO take to show results?",
        a: "Crawlable groundwork lands immediately; citation movement in AI engines typically appears within 2–6 weeks as models refresh retrieval indexes.",
      },
    ],
    primaryCta: { href: "/growth", label: "Claim the AI answers" },
    services: ["Entity grounding", "JSON-LD schema", "Citation engineering", "AI crawler access", "Citation tracking"],
  },
];

export function getSolution(slug: string): Solution | undefined {
  return SOLUTIONS.find((s) => s.slug === slug);
}
