<div align="center">

# RhasanStudio

**Obsidian Cyber-Minimalist AI & Engineering Agency (Rhasan@dev): website design, development, DevOps & CI/CD, Rust, AI SaaS, 3D experiences, SEO/GEO/AEO and image post-production.**

Fixed-price builds **$490–$20,000** · Image post-production from **$0.25/image** · **60-day free maintenance warranty**

[![CI](https://github.com/Rhasan2026/Rhasan-S-protfolio-2026/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Rhasan2026/Rhasan-S-protfolio-2026/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16.5.3-000000)
![React](https://img.shields.io/badge/React-19.3.1-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6)
![Prisma](https://img.shields.io/badge/Prisma-6.4-2D3748)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-4169E1)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4.3.3-06B6D4)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020)

[Website](https://rhasan.pages.dev/) · [Services](https://rhasan.pages.dev/services) · [Studio](https://rhasan.pages.dev/studio) · [Work demos](https://rhasan.pages.dev/work) · [Free Tools](https://rhasan.pages.dev/free-tools)

</div>

---

## Table of Contents

- [About](#about)
- [Detailed Works](#detailed-works)
  - [Pages & routes](#pages--routes)
  - [Homepage](#homepage)
  - [Interactive demos (`/work`)](#interactive-demos-work)
  - [Free tools](#free-tools)
  - [Studio & services](#studio--services)
  - [Growth, about & brand](#growth-about--brand)
  - [Admin](#admin)
  - [Conversion layer](#conversion-layer)
  - [Dual-theme design system](#dual-theme-design-system)
  - [SEO / GEO / AEO system](#seo--geo--aeo-system)
  - [Performance system](#performance-system)
  - [Security system](#security-system)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Quick Start](#quick-start)
- [Environment Variables](#environment-variables)
- [Database](#database)
- [Authentication & Admin](#authentication--admin)
- [Available Scripts](#available-scripts)
- [Testing & QA](#testing--qa)
- [Google Maps & Local Visibility](#google-maps--local-visibility)
- [Deployment](#deployment)
- [Content Management](#content-management)
- [CI/CD](#cicd)
- [Flagship Projects](#flagship-projects)
- [Pending Owner Tasks](#pending-owner-tasks)

---

## About

**RhasanStudio** is the production website and lead platform of an AI & engineering agency led by **Rakibul Hasan (`Rhasan@dev`)** — Senior Full-Stack Developer, AI/RAG Systems Architect & Studio Lead, based in Chirirbandar, Dinajpur (Rangpur), Bangladesh (pin: 25.64583, 88.77866), serving clients locally and remotely worldwide.

It combines a marketing site, interactive product demos, free tools (AI image generator, WebP optimizer, e-book vault), a visual post-production studio with estimator and free-trial flow, a scope calculator with fixed-price tiers, and an authenticated admin dashboard — backed by Prisma + Supabase PostgreSQL on Cloudflare Workers.

Every software build ships with a **60-day free maintenance warranty**: bug fixes, uptime monitoring, dependency security patches and minor tweaks after launch. Clients receive 100% code ownership in their own repositories.

## Detailed Works

### Pages & routes

| Route | Description |
|---|---|
| `/` | Home: animated hero with live system tabs + terminal, trust stats, capabilities bento, flagship case studies, 6-stage delivery pipeline, architecture blueprint, founder spotlight, FAQ + CTA |
| `/services` | Services catalog, pricing tiers, and the interactive scope calculator (`#quote`) |
| `/studio` | Image post-production studio: before/after slider, service gallery, estimator, free-trial request form |
| `/work` | Interactive demos: knowledge graph, HRM dashboard, CRM kanban, B2B lead-gen explorer |
| `/growth` | SEO / GEO / AEO growth offering |
| `/free-tools` | AI image generator, WebP optimizer, e-book vault |
| `/about` | Founder profile, credentials, DevVortex Global map embed, contact |
| `/brand` | Brand identity system: logo suite, custom icons, color tokens, type scale |
| `/solutions/[slug]` | 8 programmatic service landing pages (see `src/lib/solutions.ts`) |
| `/admin/login` | Admin sign-in (noindex) |
| `/admin` | Admin dashboard: quotes, free trials, e-book downloads (auth-guarded) |
| `/api/health` | Public health check (pings the database, never cached) |
| `/api/generate-image` | `POST` AI image generation (Zod-validated, rate-limited, 60s deadline) |
| `/sitemap.xml` · `/robots.txt` · `/opengraph-image` · `/llms.txt` | Generated SEO/AI-crawler files |

Legacy blueprint URLs (`/pricing`, `/resources`, `/contact`, `/services/<topic>`) permanent-redirect (308) in `src/proxy.ts` to their real equivalents.

### Homepage

- **Hero** — word-reveal headline with gradient spans, live system tabs (AI & RAG SaaS / Rust + REA Engine / …) driving a terminal mockup and metrics, dual CTAs with response-time microcopy (“Replies within 24 hours · Fixed-price proposal, no obligation”), and a trust strip (20+ production apps, 26+ AI models, CWV budgets, 2-month maintenance).
- **Neural-core canvas** — React Three Fiber visual, code-split with `next/dynamic` (`ssr: false`) behind a CSS glow fallback.
- **Capabilities bento** — six engineering pillars as spotlight cards (mouse-tracking radial highlight, rust variant for the Rust card), clean 3×2 grid on desktop.
- **Flagship case studies** — live deployments (OllamoMUI, GradBridge, ClippingBD pipeline) with outbound links and `SoftwareApplication` schema.
- **Delivery pipeline** — six-stage bento flow (“One brief in. One maintained launch out.”) rendered by the shared zero-dependency `BentoPipeline`.
- **Architecture blueprint** — hand-drawn SVG system diagram (Edge & Presentation → AI SaaS/RAG + Rust/REA → Data/Vector/DevOps) plus four pillar cards and the warranty band. SVG fills are theme-tokenized (`fill-card`/`fill-elevated`/accent tokens), so it themes correctly in light mode.
- **Founder spotlight** — portrait (WebP, priority-loaded), availability badge, direct-contact positioning.
- **FAQ + CTA band** — visible FAQ mirroring the `FAQPage` schema (same source array), followed by quote/WhatsApp/studio actions.

### Interactive demos (`/work`)

Zero-dependency, hand-rolled SVG/CSS charts (no chart library), sample data chip-labelled “Demo data” on every panel:

- **Knowledge Graph** — center-node skill map (Frontend & 3D / Backend & Systems / Database & AI / DevOps & Search) with clickable/keyboard-focusable discipline nodes, synced pill selector, edge highlighting and a detail panel.
- **HRM Dashboard** — KPI row; tabbed charts (Overview workforce donut with center total, Attendance department bars, Performance 6-month line/area trend) with hover titles and ARIA labels; employee directory with department chips **and** name/role search and a live “Showing X of Y” count.
- **CRM Pipeline** — drag-and-drop deal cards across New Lead → Contacted → Proposal → Closed Won (HTML5 drag with drop highlighting) plus per-card stage selectors for keyboard/touch; open-pipeline and closed-won totals recalculate live (`aria-live`); Reset demo button.
- **B2B Lead Generation** — intent-score filters (All / Hot 85+ / Warm 70+) that really filter the account list; selecting an account swaps a grounded AI summary panel (sources = CRM records only) with a recommended next action and human-approved outreach note.
- Each demo ends with a “Want this for your company? Scope it in 60 seconds” CTA to the quote calculator.

### Free tools

All three widgets are heavy client islands, loaded lazily (see Performance):

- **AI Image Generator** (`/api/generate-image`) — prompt + style presets, 1024px PNG in three aspect ratios, generated on demand via the server-side provider SDK (`z-ai-web-dev-sdk`, key never client-side), rate-limited 6/5 min per IP, Zod-validated, 60s hard deadline, generic errors only.
- **WebP Image Optimizer** — batch-compress PNG/JPG to WebP **entirely on-device** (Canvas API): zero uploads, zero server cost, instant downloads.
- **E-Book Vault** — three production playbooks as free PDFs (Full-Stack + RAG SaaS Architecture, Rust + Three.js Web Engineering, SEO/GEO/AEO Dominance): email-gated downloads logged to `EbookDownload`. PDFs live in `public/ebooks/`.

### Studio & services

- **Before/After slider** — draggable (pointer + keyboard) comparison over real retouching pairs (clipping-path cutout, ghost mannequin, jewelry, color grade, background swap), with BEFORE/AFTER chips.
- **Service gallery** — tabbed categories (E-commerce / Apparel / Jewelry / Beauty) switching slider content, accessibility-tested.
- **Estimator + free-trial form** — quantity/pricing estimator; trial requests (category, sample link restricted to `https://`, instructions) validated with Zod and stored.
- **Scope calculator** (`/services#quote`) — fixed-base tier estimator ($490 / $1,490 / $2,490 / $4,900+ tiers with optional paid add-ons) with persisted localStorage draft; submissions (name, contact, tier, modules, budget, brief) stored in `ProjectQuote`.

### Growth, about & brand

- **`/growth`** — SEO/GEO/AEO offering: technical + programmatic SEO, schema engineering, AI-crawler readiness, content systems — from $299.
- **`/about`** — founder profile with credentials, engagement model, visible FAQ mirror, and the DevVortex Global Google Maps embed for local entity signals.
- **`/brand`** — the identity system itself: isometric RH logo suite (horizontal/monochrome/app-icon lockups), seven custom dual-tone service icons, the obsidian/cyan token palette, and the type scale. (Specimen artwork there is intentionally fixed-dark in both themes.)

### Admin

Single-admin, environment-backed auth (no public sign-up, no Supabase Auth):

- **Login** (`/admin/login`) → server action → bcrypt verify (timing-equalized) → HS256 JWT (jose) in an httpOnly, SameSite=Lax, Secure-outside-dev cookie, 7-day expiry.
- **Guard** — `src/proxy.ts` redirects unauthenticated `/admin/*` to login; pages re-verify server-side via `requireAdmin()` (authoritative check).
- **Dashboard** — latest quotes, free trials and downloads with counts, plus logout. All admin responses send `Cache-Control: no-store`.

### Conversion layer

Built to turn visits into enquiries (design: `docs/superpowers/specs/2026-12-27-client-conversion-layer-design.md`):

- **Floating WhatsApp button** (desktop/tablet, bottom-left) and **sticky mobile CTA bar** (Get a Free Quote + WhatsApp, safe-area padded) on every page except `/admin`; footer grants mobile clearance so nothing is obscured.
- Hero response-time microcopy, per-demo CTAs on `/work`, FAQ CTA band, footer CTA row + back-to-top. No popups, no fabricated urgency.

### Dual-theme design system

One token system drives both themes — **Obsidian Midnight** (dark) and **Calm Sky & Gradient Seas** (light), switched by the navbar `ThemeToggle` or the floating SkyConsole and persisted in localStorage:

- Tailwind v4 `@theme` tokens (`--color-primary/secondary/muted/card/elevated/accent…`) flip under `html.sky-light`: dark slate text (`#0F172A`/`#334155`) on white/slate surfaces, AA-darkened accents for small labels, and a full `--background`/`--foreground` flip so even inherited-color text themes correctly.
- **Solid accent fills** (`--color-accent-solid`) stay bright cyan/emerald in both themes for button backgrounds paired with dark text.
- **Dark islands** (`header` was removed from this scope when it became genuinely adaptive; `.dark-island`/`glass-surface` panels — hero terminal glass, founder badge, before/after chips, sticky mobile bar — keep light text on dark glass in both themes by design).
- The Three.js sky itself re-palettes per theme (pastel gradient + soft seas in light, obfuscated by a white wash veil so no dark bands repeat on scroll).
- The header is genuinely adaptive (light glass bar in light mode, obsidian glass in dark); the footer themes via tokens (light-glass icon chips and slate watermark in light mode).

### SEO / GEO / AEO system

- Per-page metadata (titles rendered at 52–63 chars via the layout template, descriptions 132–160 chars), canonicals, OpenGraph, Twitter cards.
- **Schema** (`src/components/seo/`): `ProfessionalService` + `Organization`, `Person` (founder, geo pin 25.64583/88.77866, `hasMap`), `Service` + `Offer` catalog, `FAQPage` (visible FAQ mirrors it), flagship `SoftwareApplication` ×2, `BreadcrumbList` on every content page (visible trails). JSON-LD serialized with `<`/`>` escaping (no `</script>` breakout). `HowTo` deliberately not used (Google retired it).
- **Sitemap** — all core routes + 8 solution pages (no fake `lastModified`). **Robots** — search + AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended) allowed; `/api/` and `/admin/` disallowed. **`/llms.txt`** — entity summary for AI engines (identity, pin coords, services, links). **Agentic discovery** — `/.well-known/ard.json` ARD manifest (host plus tool/service entries with `urn:air:` ids and representative queries), and IndexNow submission of all sitemap URLs (key file at root; accepted by Bing/IndexNow).
- **International positioning** — dual-track with local: USD fixed pricing, direct-architect access and remote delivery for the US, UK/EU, Canada, Australia and GCC are front-and-center on Services/Studio/Growth and every solution page, while Chirirbandar/Dinajpur entities stay in schema, About and footer for local ownership. Playbook: [`docs/international-seo.md`](docs/international-seo.md). Source blueprint: [`docs/seo-blueprint-500-keywords.txt`](docs/seo-blueprint-500-keywords.txt).
- Programmatic long-tail pages from `src/lib/solutions.ts` (also seeded into the `Solution` table). Full findings history: [`docs/seo-audit-2026-12-27.md`](docs/seo-audit-2026-12-27.md) the 2026-12-28 delta audit [`docs/seo-audit-2026-12-28.md`](docs/seo-audit-2026-12-28.md), and the [2026-12-30 delta audit](docs/seo-audit-2026-12-30.md) (canonical rhasan.pages.dev crawl, 16/16 clean).

### Performance system

- **Turbopack everywhere:** `dev` and `build` scripts run `next dev/build --turbopack` explicitly (Next 16 default).
- **Prerender + PPR:** `cacheComponents` (Partial Prerender) and `partialPrefetching`; vinext prerenders all routes (`prerender: { routes: "*" }` in `vite.config.ts`).
- **Lazy loading, two stages:** heavy client islands use `next/dynamic` with `ssr: false` from client wrappers (`LazyTools`, `LazyWork`), gated by an IntersectionObserver `LazyMount` (480px root margin) with reserved-height skeletons — chunks download only when scrolled near. The Three.js sky mounts on `requestIdleCallback`; the 901KB three chunk is never in initial HTML script tags.
- **Measured baselines (2026-12-27 build output):** home initial JS 814KB uncompressed across 15 scripts (three.js excluded), free-tools 763KB, work 763KB after lazy splits; Maps iframe `loading="lazy"`; preview images `loading="lazy" decoding="async"`.
- **Canvas paint budget:** the sky backdrop (full-screen gradients + nebulae) is painted once per resize/theme into an offscreen cache and blitted per frame; draws are capped at 30fps and skipped when the tab is hidden; the aurora headline gradient is static (no per-frame repaint) and word reveals animate transform/opacity only. Browserslist is pinned to modern targets to cut legacy-JS transforms.
- **Images/fonts:** all 11 photos resized to WebP under `public/images/opt/` (5.87MB → 0.80MB) served via `next/image`; AVIF/WebP formats + 1-year cache TTL configured; fonts via `next/font` (Inter, Plus Jakarta Sans, JetBrains Mono) with display swap.
- **Package imports:** `optimizePackageImports` for framer-motion/lucide-react; production `removeConsole` excluding error/warn (server security logs preserved).
- **Button system:** primary CTAs share the clipped-shine + press-feedback `.btn-premium` treatment; secondary elevated buttons gain a soft shadow/border lift in light mode so they stay defined on pale surfaces; floating controls (back-to-top, SkyConsole) clear the sticky mobile CTA bar.

### Security system

Full audit 2026-12-27 (see git history) — highlights:

- **Passwords:** bcrypt cost 12, per-hash random salt; dummy-hash timing equalization so wrong-email and wrong-password are indistinguishable; one generic login error; failures logged without credentials.
- **Sessions:** HS256 JWT via WebCrypto keys, algorithms pinned to `HS256`, issuer-pinned, payload shape-checked (`email` string + `role: "admin"`), minimum 32-char secret, fail-closed when unconfigured.
- **Rate limiting:** login 5/10 min, form submissions 8/10 min, image generation 6/5 min per IP (spoof-resistant client-IP derivation).
- **Input & data:** Zod validation on every server action and API route; Prisma parameterized queries only (zero raw SQL); `https://`-only sample links; JSON-LD script-breakout escaping.
- **Headers** (`next.config.ts`, verified live): CSP (`default-src 'self'`, `frame-src` limited to Google Maps, `object-src 'none'`, `frame-ancestors 'none'`, `upgrade-insecure-requests`; `unsafe-inline` documented as framework-required, `unsafe-eval` dev-only), HSTS 1 year + subdomains, `X-Frame-Options: DENY`, `nosniff`, strict Referrer-Policy, Permissions-Policy, COOP `same-origin`, and `Cache-Control: no-store` on `/admin/*`.
- **Secrets hygiene:** environment-only values (`.env` gitignored, placeholders in `.env.example`), credential-file patterns blocked in `.gitignore`, Worker secrets declared via `bindings.secret()`. A `DATABASE_URL` committed in the initial commit was purged from git history on 2026-12-27 and the session secret rotated; the DB password rotation itself is an owner dashboard step (see Pending Owner Tasks).
- **Dependencies:** Dependabot security updates enabled; gitleaks + CodeQL + dependency-review workflow gates PRs (fail on high). `npm audit`: 0 critical / 5 high confined to the dev-only miniflare `ws` chain — latest versions already installed, the only audit “fix” is a downgrade, and no upstream fix exists yet (Dependabot will PR it when one ships). Production runtime deps: 0 critical / 0 high.

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router, Turbopack, Cache Components/PPR) | 16.5.3 |
| UI | React / React DOM | 19.3.1 |
| Language | TypeScript (strict) | ^5 |
| Styling | Tailwind CSS + Turbopack plugin | 4.3.3 |
| Motion & icons | Framer Motion · Lucide | ^15.0.3 · ^1.94.0 |
| 3D | three · @react-three/fiber | ^0.187.0 · ^9.8.2 |
| Diagrams & charts | Hand-rolled SVG + bento components (zero-dependency) | — |
| ORM | Prisma (`prisma` + `@prisma/client`, pg driver adapter) | 6.4.0 |
| Database | Supabase PostgreSQL (pooled) | 17 |
| Validation | Zod | ^4.6.7 |
| Auth | bcryptjs (hashing) · jose (JWT sessions) | ^3.0.3 · ^6.3.1 |
| AI image gateway | z-ai-web-dev-sdk | ^0.0.18 |
| Testing | Vitest · Testing Library · jsdom | ^5.1.2 · ^16.3.3 · ^31.3.0 |
| Deployment | Cloudflare Workers via vinext + cf CLI; Hyperdrive binding → Supabase | vinext ^1.4.9 |
| Tooling | ESLint 9 (eslint-config-next 16.5.3) · tsx (seed runner) · Vite 8 | ^9.39.5 · ^4.23.16 · ^8.4.6 |

## Architecture

```mermaid
flowchart TD
    Visitor(["Visitor"]) -->|"HTTPS"| Next["Next.js 16 App Router"]
    Admin(["Admin"]) -->|"/admin/login"| Next
    Next -->|"Server Actions + Prisma"| DB[("Supabase PostgreSQL 17")]
    Next -->|"Node runtime - transaction pooler"| DB
    Next -->|"Migrations - session pooler"| DB
    Next -->|"Workers runtime - Hyperdrive"| DB
    Next -->|"POST /api/generate-image"| AI["Z-AI image gateway"]
    Visitor -->|"client-side"| Tools["WebP compressor and lazy tool chunks"]
    Next --> SEO["Static SEO and llms.txt"]
    Next -->|"Prerendered routes"| Edge["Cloudflare edge cache"]
```

Runtime queries use `DATABASE_URL` (transaction-mode pooler, `pgbouncer=true`); migrations use `DIRECT_URL` (session-mode pooler), which the transaction pooler cannot run. On Cloudflare Workers the same Prisma client runs on the pg driver adapter over the **Hyperdrive** binding (session-pooler origin) with a fresh pool per request (pooled sockets hang across requests in workerd — verified live); on Node a cached client serves the pooler URL. See `src/lib/prisma.ts`.

## Quick Start

**Prerequisites:** Node.js 22+ (matches CI), npm, and a Supabase project (or any PostgreSQL database).

```bash
# 1. Configure environment
cp .env.example .env
#    Fill in DATABASE_URL + DIRECT_URL (Supabase pooler URLs),
#    ADMIN_EMAIL, ADMIN_PASSWORD_HASH, SESSION_SECRET, see below.

# 2. Install dependencies (postinstall runs `prisma generate`)
npm install

# 3. Apply database migrations
npx prisma migrate dev

# 4. (Optional) Seed the catalog tables
npm run db:seed

# 5. Start development server (Turbopack, fixed port 3000)
npm run dev            # http://localhost:3000
```

> The real `.env` is gitignored and must never be committed. Only `.env.example` (placeholders) belongs in git.

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL via the **transaction-mode pooler** (port 6543, `?pgbouncer=true`), used by the running app on Node |
| `DIRECT_URL` | Yes | PostgreSQL via the **session-mode pooler** (port 5432), used by Prisma migrations and as the Hyperdrive origin |
| `ADMIN_EMAIL` | Yes (for `/admin`) | The single admin login email |
| `ADMIN_PASSWORD_HASH` | Yes (for `/admin`) | bcrypt hash (cost 12) of the admin password, generate with the helper below |
| `SESSION_SECRET` | Yes (for `/admin`) | JWT signing secret, minimum 32 characters |

Generate the admin password hash and a session secret:

```bash
node scripts/hash-admin-password.mjs '<your-password>'
openssl rand -base64 48    # SESSION_SECRET
```

## Database

Prisma schema (`prisma/schema.prisma`, `engineType = "library"` + `driverAdapters` preview for workerd) over Supabase PostgreSQL. **Row Level Security is enabled on every public table**; the app connects as the `postgres` role (BYPASSRLS via Prisma), while anon/Data-API access gets zero rows.

| Table | Purpose |
|---|---|
| `ProjectQuote` | Scope-calculator submissions (name, contact, tier, modules, budget, brief) |
| `FreeTrialImage` | Studio free-trial requests (category, sample link, instructions) |
| `EbookDownload` | E-book download log (email, slug, timestamp) |
| `Solution` | Seeded catalog mirroring `src/lib/solutions.ts` (8 rows) |
| `Ebook` | Seeded catalog mirroring `src/lib/ebooks.ts` (3 rows) |

Indexes cover `email`, `status`, `createdAt` (and `ebookSlug`/`downloadedAt`) on the transactional tables; catalog slugs are unique.

**Migrations** (`prisma/migrations/`): `init` (tables) → `enable_rls` → `full_database` (catalog tables + indexes). Manage with:

```bash
npm run prisma:migrate     # prisma migrate dev
npx prisma migrate status  # verify sync (uses DIRECT_URL)
npm run prisma:studio      # browse data locally
npm run db:seed            # seed catalog tables (idempotent)
```

**Seeding is catalog-only and idempotent** (upserts by slug): it mirrors `SOLUTIONS` and `EBOOKS` into the database and reports transactional counts without ever inserting fake leads, trials or downloads.

## Authentication & Admin

Single-admin authentication guarding `/admin` — there is intentionally **no public sign-up**.

- **Login:** `/admin/login` → server action (`src/lib/auth-actions.ts`) → bcrypt verify (timing-equalized dummy compare on mismatch) → HS256 JWT (jose) in an **httpOnly, SameSite=Lax** cookie (Secure everywhere except development, 7-day expiry)
- **Guard:** `src/proxy.ts` redirects unauthenticated `/admin/*` to login and 308-redirects legacy blueprint URLs; pages re-verify server-side via `requireAdmin()` (`src/lib/auth.ts`)
- **Brute-force protection:** 5 attempts / 10 minutes / IP, one generic error message, timing-equalized credential check, failed attempts logged (never the password/email)
- **Dashboard:** latest quotes, free trials and downloads with counts, plus logout
- **Rotate credentials:** regenerate `ADMIN_PASSWORD_HASH` with `scripts/hash-admin-password.mjs` (max 72 bytes); rotating `SESSION_SECRET` invalidates all existing sessions

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Development server with Turbopack (`next dev --turbopack`, fixed port 3000) |
| `npm run build` | Production build with Turbopack (`next build --turbopack`) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (app source in `src/`) |
| `npm run prisma:generate` | Generate the Prisma client (also runs on `npm install`) |
| `npm run prisma:migrate` | Create/apply migrations (`prisma migrate dev`, via `DIRECT_URL`) |
| `npm run prisma:studio` | Open Prisma Studio |
| `npm run db:seed` | Seed catalog tables from code data (idempotent) |
| `npm run build:vinext` | Build the Cloudflare Workers bundle (vinext) |
| `npm run dev:vinext` | Local vinext dev server (port 3001) |
| `npm run start:vinext` | Preview the Workers bundle locally |
| `npm run deploy:vinext` | Deploy to Cloudflare Workers (worker `rhasanstudio`) |

Test commands (not npm scripts): `npx tsc --noEmit` · `npx vitest run`

## Testing & QA

**41 tests across 8 files** (`src/**/*.test.*`), covering:

- `src/lib/auth.test.ts` — session round-trip, tamper/wrong-secret/expiry rejection, credential accept/reject, unconfigured fail-closed
- `src/lib/actions.test.ts` — Zod validation of quote/trial forms (incl. https-only sample-link guard)
- `src/lib/rate-limit.test.ts` — sliding window + spoof-resistant client-IP derivation
- `src/lib/store.test.ts` — Prisma mapping (JSON-encoded modules) and capacity guard
- `src/app/api/health/route.test.ts` — 200 / 503 (ping failure) contract
- `src/app/api/generate-image/route.test.ts` — 400 validation, data-URL success, no provider-error leakage
- `src/components/seo/JsonLdSchema.test.tsx` — Person/Organization schema fields
- `src/components/studio/ServiceGallery.test.tsx` — category tabs render/switch with accessibility attributes

Run locally:

```bash
npx tsc --noEmit   # type check
npm run lint       # ESLint
npx vitest run     # unit/component tests
npm run build      # production build (Turbopack)
```

Plus per-change browser QA in both themes (computed-style contrast checks, overflow/broken-image scans, console-error checks) and live route verification after deploys. Final sweep 2026-12-28: zero-warning build, light-theme border-token fixes, both production hosts verified live. One auth test is timing-sensitive under parallel load (bcrypt cost 12 in jsdom) and may flake when the full suite runs hot — it passes consistently alone.

## Google Maps & Local Visibility

On-site signals are in place: `ProfessionalService` + `Person` schema with geo coordinates (25.64583, 88.77866, Chirirbandar, Dinajpur 5240, Rangpur — the DevVortex Global pin), a `hasMap` Google Maps link, a visible map embed on `/about`, footer MapPin link, and an entity summary in `/llms.txt`.

**Done (2026-12-28):** Google Business Profile created and verified following this checklist (kept as the record of what was set up) at [business.google.com](https://business.google.com):

1. Business name: `RhasanStudio (Rhasan@dev)`
2. Categories: Web designer (primary), Software company
3. Service areas: Dinajpur, Rangpur, Bangladesh + remote worldwide (service-area business, no street address needs to be shown)
4. Website: your live URL · Phone/WhatsApp and email: same as in the footer
5. Add photos (workspace, founder, project screenshots) and complete Google's verification
6. Ask happy clients for Google reviews — profile completeness + reviews are the main local ranking levers beyond this codebase

Ready-to-paste GBP pack (description, services tab, Q&A seeds, photo captions, review templates, local posts): [`docs/local-seo-chirirbandar.md`](docs/local-seo-chirirbandar.md).

## Deployment

### Cloudflare Workers (live)

Production runs on **Cloudflare Workers** via [vinext](https://github.com/cloudflare/vinext) (the existing Next.js app builds alongside it unchanged): **https://rhasanstudio.rakibul-kimi-batch.workers.dev**, also the site's canonical main domain (`SITE_URL` in `src/lib/site.ts`). Cloudflare Workers Builds also deploys automatically on every push to `main` (Worker name in `cloudflare.config.ts` must stay `rhasanstudio` to match the Git-connected build project).

- **Config:** `cloudflare.config.ts` (Worker `rhasanstudio`, static-assets cache, Cloudflare Images, Hyperdrive binding) + `vite.config.ts` (vinext + Cloudflare plugins, `prerender: { routes: "*" }`). Build output under `.cloudflare/` is gitignored.
- **Database:** Prisma runs on the pg driver adapter fed by the **Hyperdrive** binding (`HYPERDRIVE`), which pools the Supabase origin (session pooler). The client is generated with `engineType = "library"` + `driverAdapters` preview so it executes in workerd (see `src/lib/prisma.ts`: fresh pool per request on Workers, cached client on Node).
- **Secrets** (values live in `.env`, never in git): declared with `bindings.secret()` in the config and uploaded once:
  `cf workers secrets update ADMIN_EMAIL --worker rhasanstudio --type secret_text --text <value>` (same for `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`, `DATABASE_URL`)
- **Deploy:** `npm run deploy:vinext` (requires `cf auth login` or `CLOUDFLARE_API_TOKEN`)
- **Local Worker preview:** `npm run build:vinext && npm run start:vinext`, with `CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE` set to your session-pooler URL (`?sslmode=require`) so the local Hyperdrive binding can reach the database. Copy `.dev.vars.example` to `.dev.vars` for local secret values. (In vinext dev/preview the admin login may report “not configured”, test auth locally with `npm run dev` (Next.js), which reads `.env` directly; deployed secrets are authoritative.)

### Domain status

- **Main (canonical) domain:** `https://rhasan.pages.dev` — free Cloudflare Pages subdomain serving the Workers deployment via edge proxy (see [`docs/free-lifetime-domain.md`](docs/free-lifetime-domain.md)); same build also served at the workers.dev mirror, with canonicals/sitemap/robots/schema all pointing at rhasan.pages.dev. The former codernesthq.online Vercel alias was removed 2026-12-30 (deployment disabled upstream; no code or docs reference it anymore). Free-domain pursuit for is-a.dev closed 2026-12-29 after both registration paths were denied (closure record in [`docs/free-domain/`](docs/free-domain/README.md)).

### Node.js (alternative)

1. Set all variables from [.env.example](.env.example) in your host (never commit the real `.env`).
2. `npm install` — the `postinstall` hook runs `prisma generate`.
3. Apply migrations: `npx prisma migrate deploy` (uses `DIRECT_URL`).
4. Optionally seed the catalog: `npm run db:seed`.
5. `npm run build && npm run start` on any Node.js 22+ host — instances are stateless apart from in-memory rate-limit buckets.

## Content Management

Pages render statically from code catalogs. To change content:

1. Edit `src/lib/solutions.ts` (solutions) or `src/lib/ebooks.ts` (e-books).
2. Re-run `npm run db:seed` to mirror the change into the `Solution`/`Ebook` tables (upserts by slug; reorder by editing array order).

## CI/CD

`.github/workflows/ci.yml` runs on every push and pull request (Node 22): `npm ci` → lint → `tsc --noEmit` → Vitest → production build. The build needs no secrets, since it never connects to the database at build time. Cloudflare Workers Builds deploys `main` pushes independently.

**Security workflow** (`.github/workflows/security.yml`, verified green on first run): gitleaks secret scanning (full history on push + weekly schedule, diff-scoped on PRs), CodeQL `javascript-typescript` analysis with security-and-quality queries, and a dependency-review gate that fails PRs introducing **high**-severity dependency vulnerabilities. Least-privilege permissions throughout.

**Dependabot** (`.github/dependabot.yml`): weekly grouped minor/patch updates for npm (next-react, prisma-database, testing, build-tooling, runtime-libs groups), GitHub Actions, and pip (`scripts/requirements.txt` — Pillow/numpy/reportlab for the asset scripts); major bumps arrive as individual PRs. Branch-tested 2027-01-02: Tailwind 4.3.5 + three 0.188 landed green; Prisma 7.10.1/8.0.1 and TypeScript 7.1.2 majors are pinned-ignore in the config (install/generate/eslint failures) until their core migrations land. Vulnerability alerts and automated security fixes are enabled on the repository.

## Flagship Projects

1. **[OllamoMUI](https://ollamomui.vercel.app/)** — free local LLM proxy (OpenAI/Anthropic/Groq/DeepSeek support, pgvector RAG)
2. **[GradBridge](https://grad-bridge-beta.vercel.app/)** — multi-user AI agent workspace for CS graduates
3. **ClippingBD Pipeline** — enterprise e-commerce visual post-production workflow (hand-drawn clipping paths + automated FastAPI delivery)

## Pending Owner Tasks

Code-side work is complete and deployed; these need the owner's accounts/dashboard access:


- [ ] **Supabase database password rotation** — Dashboard → Settings → Database → Reset database password; then update `DATABASE_URL`/`DIRECT_URL` in `.env`, the Worker `DATABASE_URL` secret, and the Hyperdrive origin connection string (the pre-purge `DATABASE_URL` from git history stays valid until this is done)
- [x] **Google Business Profile** — created + verified 2026-12-28 per the Local Visibility checklist above (collecting client reviews is ongoing)
- [x] **Google Search Console (done 2026-12-28)** — ownership of `https://rhasan.pages.dev` verified via HTML file (served 2026-12-27); `sitemap.xml` submitted in GSC (Indexing → Sitemaps) and indexing requested for `/`, `/work`, `/free-tools` (Bing/IndexNow submitted automatically on the canonical host)
- [ ] **Google API credentials** — set `GOOGLE_API_KEY` (or the claude-seo config file) to enable field CWV (CrUX) and GSC measured reporting in future audits

---

<div align="center">

Built with **Next.js 16 · React 19 · Prisma 6 · Supabase PostgreSQL · Cloudflare Workers**

</div>
