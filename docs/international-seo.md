# International SEO Playbook — Abroad Clients, Local Roots

> **Status (2026-12-28):** On-site implementation shipped (commit `83bc894`: Services remote-delivery section, Studio bulk-retouching section, Growth AI-search section, solutions remote-delivery strip, llms.txt international lines). The outreach/promotion steps below remain owner-executed.

Dual-track positioning: **Chirirbandar/Dinajpur owns local search**
(schema locality, About map, footer, GBP — see
`docs/local-seo-chirirbandar.md`) while **technical specialization +
fixed-price certainty + direct architect access** wins international
searches. International buyers don't search for "Chirirbandar" — they
search for stacks, outcomes, and senior execution without $150/hr
agency overhead.

## Keyword map (one primary intent per page)

| Page | Primary intent | Supporting phrases woven naturally into copy |
|---|---|---|
| `/` | fixed price SaaS MVP development agency; boutique software engineering agency for startups | build AI SaaS MVP under $2500; web development agency with free maintenance |
| `/services` | hire full stack Next.js TypeScript developer; Next.js SaaS custom development | multi-LLM gateway integration services; usage-based billing |
| `/solutions/rag-pipeline-development` | custom RAG pipeline development agency | pgvector hybrid search implementation; enterprise AI knowledge base developer |
| `/solutions/ai-saas-development-company` | hire AI agent developer; B2B AI lead enrichment automation | production AI agents for SaaS platforms |
| `/solutions/rust-api-development-services` | hire Rust backend developer; Rust Axum API development services | sub-5ms low latency backend engineering; WebAssembly web application development |
| `/solutions/threejs-3d-web-development` | Three.js 3D product configurator agency | React Three Fiber web developer; interactive WebGL landing page design |
| `/solutions/ecommerce-image-retouching-services` + `/studio` | outsourced clipping path service for e-commerce; bulk product photo editing service $0.25 | ghost mannequin photo editing for apparel brands; Amazon product image background removal service; jewelry photo retouching outsourcing; high-volume e-commerce retouching studio; free trial product photo editing |
| `/growth` | Generative Engine Optimization (GEO) agency; Answer Engine Optimization (AEO) services | how to rank brand in ChatGPT and Perplexity; Next.js technical SEO and JSON-LD schema audit; programmatic SEO development agency; llms.txt implementation service |
| `/solutions/*` (all) | remote delivery trust layer | see Regional modifiers below |

## Regional modifiers (use naturally, never stuffed)

- **US & Canada:** "remote Next.js agency for US startups", "offshore AI development partner North America"
- **UK & Europe:** "remote full-stack engineering studio UK", "GDPR-ready SaaS development Europe"
- **UAE & Saudi Arabia (GCC):** "SaaS and AI web development Dubai", "e-commerce website & photo studio UAE"
- **Australia:** "remote web app & AI agency Australia"

Where they live on-site: Services remote-delivery cards, a remote-delivery
strip on every `/solutions/[slug]` page, Studio bulk-retouching section,
Growth AI-search section, `llms.txt` international lines, and schema
`areaServed` (cities + Bangladesh + Worldwide).

## Positioning rules (what converts abroad buyers)

1. **Direct architect, no middlemen** — the Founder Spotlight promise
   ("Work directly with the lead architect… 100% code ownership, 60-day
   free maintenance") is the trust trigger; keep it above the fold and
   repeated on service pages.
2. **Fixed-price certainty in USD** — $490–$20,000 builds and $0.25/image
   retouching stated in hero, metadata, pricing tiers and schema
   `priceRange`. No hourly ambiguity.
3. **Proof over claims** — live demos (`/work`), live flagships
   (OllamoMUI, GradBridge), real before/after retouching pairs, and the
   architecture blueprint carry the credibility load.
4. **Free tools as lead magnets** — the WebP optimizer and AI image
   generator are the top-of-funnel: promote where builders hang out
   (r/SaaS, r/ecommerce, r/nextjs, Product Hunt, Indie Hackers) with
   genuine-use posts (before/after WebP savings, generator demos), never
   spam. Tool landings funnel to `/studio` ($0.25/img) and `/services`
   ($490+ builds) via in-page CTAs.

## Measurement loop

- GSC → Performance → Countries: watch US/GB/AU/AE/SA impressions grow
  for the mapped queries; query-level cannibalization checks quarterly.
- Bing Webmaster + IndexNow: resubmit on content changes (key file at
  site root; batch POST accepted 202).
- PSI re-runs after each perf round (targets: Performance 95+,
  Accessibility 100, Agentic 3/3 — see `docs/seo-audit-2026-12-*.md`).
- Reviews with service keywords (local track) and case-study outcomes
  (international track) feed both GBP and AI-engine citations.
