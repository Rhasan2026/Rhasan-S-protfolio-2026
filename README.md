<div align="center">

# RhasanStudio

**Obsidian Cyber-Minimalist AI & Engineering Agency (Rhasan@dev): website design, development, DevOps & CI/CD, Rust, AI SaaS, 3D experiences, SEO/GEO and image post-production.**

Fixed-price builds **$650–$20,000** · Image post-production from **$0.25/image** · **60-day free maintenance warranty**

[![CI](https://github.com/Rhasan2026/Rhasan-S-protfolio-2026/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Rhasan2026/Rhasan-S-protfolio-2026/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16.5.3-000000)
![React](https://img.shields.io/badge/React-19.3.1-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6)
![Prisma](https://img.shields.io/badge/Prisma-6.4-2D3748)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-4169E1)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4.3.3-06B6D4)

[Website](https://rhasanstudio.is-a.dev) · [Services](https://rhasanstudio.is-a.dev/services) · [Studio](https://rhasanstudio.is-a.dev/studio) · [Free Tools](https://rhasanstudio.is-a.dev/free-tools)

</div>

---

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Routes](#routes)
- [Quick Start](#quick-start)
- [Environment Variables](#environment-variables)
- [Database](#database)
- [Authentication & Admin](#authentication--admin)
- [Available Scripts](#available-scripts)
- [Testing & QA](#testing--qa)
- [Security](#security)
- [Google Maps & Local Visibility](#google-maps--local-visibility)
- [Project Structure](#project-structure)
- [Deployment](#deployment)
- [Content Management](#content-management)
- [CI/CD](#cicd)
- [Flagship Projects](#flagship-projects)

---

## About

**RhasanStudio** is the production website and lead platform of an AI & engineering agency led by **Rakibul Hasan (`Rhasan@dev`)**. It combines a marketing site, interactive tools (scope calculator, AI image generator, image compressor, e-book vault), a visual post-production studio showcase, and an authenticated admin dashboard: backed by Prisma + Supabase PostgreSQL.

Every project ships with a **60-day free maintenance warranty**: bug fixes, uptime monitoring, dependency security patches and minor tweaks after launch.

## Features

- **Marketing site**, home, services, studio, growth, free-tools and about pages with programmatic SEO (per-page metadata, canonicals, OpenGraph, JSON-LD `Person`/`Service`/`FAQPage`)
- **Website design & development**, UI/UX design systems, accessibility-first interfaces, and type-safe Next.js/React/Rust builds (see the Design · Development · DevOps section on `/services`)
- **DevOps & CI/CD**, GitHub Actions gates (lint/types/tests/build), Cloudflare Workers deploys via Workers Builds on every push, Docker/VPS options, uptime monitoring, this repo runs on exactly that pipeline
- **8 long-tail solution pages**, generated statically from one catalog (`src/lib/solutions.ts`) with their own metadata and Service + FAQ structured data
- **Interactive product demos** (`/work`): knowledge-graph explorer, tabbed HRM dashboard (donut/bar/line charts, searchable directory), draggable CRM kanban with live pipeline totals, and a B2B lead-gen explorer with per-account AI summaries — hand-rolled SVG/CSS charts, zero extra dependencies, sample data chip-labelled
- **Bento delivery diagrams**, zero-dependency bento pipelines for services, studio, growth, free tools and about (replaced the former XYFlow canvases; `@xyflow/react` uninstalled)
- **3D living sky (dual theme)**, a Three.js Obsidian Midnight sky or Calm Sky & Gradient Seas with aurora seas, meteors (dark) and a visitor-facing console; lazy-loaded so it never blocks the first paint, with reduced-motion support. The whole UI flips with it: adaptive design tokens (dark slate on pastel in light mode), a genuinely adaptive header/footer, and dark-island panels (hero terminal, sticky mobile bar) that stay dark in both themes
- **Conversion layer**, floating WhatsApp button (desktop) + sticky mobile CTA bar (Get a Free Quote / WhatsApp) on every page, with per-demo CTAs on `/work` and hero response-time microcopy; hidden on `/admin`
- **Neural core hero**, React Three Fiber canvas, SSR-safe via `next/dynamic`
- **Scope calculator & pricing**, persisted draft (localStorage), transparent fixed-price tiers
- **Free tools**
  - AI image generator (`/api/generate-image`, rate-limited provider proxy)
  - Client-side image compressor
  - E-book vault, gated PDF downloads with download logging
- **Studio**, draggable before/after clipping-path comparison slider, free-trial request form, estimator
- **Lead capture**, quote / free-trial / e-book forms validated with Zod, rate-limited, stored in PostgreSQL
- **Admin dashboard**, authenticated (`/admin`) view of all quotes, trials and downloads
- **SEO/GEO ready**, sitemap, robots rules for search + AI crawlers, OpenGraph image, FAQ schema

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router, Turbopack, Cache Components) | 16.5.3 |
| UI | React / React DOM | 19.3.1 |
| Language | TypeScript (strict) | ^5 |
| Styling | Tailwind CSS + Turbopack plugin | 4.3.3 |
| Motion & icons | Framer Motion · Lucide | ^15.0.3 · ^1.94.0 |
| 3D | three · @react-three/fiber | ^0.187.0 · ^9.8.2 |
| Diagrams & charts | Hand-rolled SVG + bento components (zero-dependency) | — |
| ORM | Prisma (`prisma` + `@prisma/client`) | 6.4.0 |
| Database | Supabase PostgreSQL (pooled) | 17 |
| Validation | Zod | ^4.6.7 |
| Auth | bcryptjs (password hashing) · jose (JWT sessions) | ^3.0.3 · ^6.3.1 |
| AI image gateway | z-ai-web-dev-sdk | ^0.0.18 |
| Testing | Vitest · Testing Library · jsdom | ^5.1.2 · ^16.3.3 · ^31.3.0 |
| Tooling | ESLint 10 (eslint-config-next) · tsx (seed runner) | ^10 · ^4.23.16 |
| Deployment | Cloudflare Workers via vinext + cf CLI; Hyperdrive binding → Supabase | vinext ^1.4.9 |

## Architecture

```mermaid
graph TD
    Visitor((Visitor)) -->|HTTPS| Next["Next.js 16<br/>App Router · Proxy guard"]
    Admin((Admin)) -->|/admin/login| Next
    Next -->|Server Actions + Prisma| DB[("Supabase PostgreSQL 17")]
    Next -->|runtime queries<br/>transaction pooler :6543| DB
    Next -->|migrations only<br/>session pooler :5432| DB
    Next -->|POST /api/generate-image<br/>rate-limited| AI["Z-AI image gateway"]
    Visitor -->|client-side| Tools["Image compressor · localStorage drafts"]
    Next --> SEO["Static SEO:<br/>metadata · JSON-LD · sitemap · robots"]
```

Runtime queries use `DATABASE_URL` (transaction-mode pooler, `pgbouncer=true`); migrations use `DIRECT_URL` (session-mode pooler), which the transaction pooler cannot run. On Cloudflare Workers the same Prisma client runs on the pg driver adapter over the **Hyperdrive** binding (session-pooler origin) with a fresh pool per request — see Deployment.

## Routes

| Route | Description |
|---|---|
| `/` | Home, hero, capabilities bento, case studies, pipeline flow, founder spotlight |
| `/about` | About the founder and agency |
| `/services` | Services and pricing tiers |
| `/studio` | Visual post-production studio (before/after, estimator, free trial) |
| `/growth` | SEO/GEO/AEO growth offering |
| `/work` | Interactive demos: knowledge graph, HRM dashboard, CRM kanban, lead-gen explorer |
| `/brand` | Brand identity system (logo, colors, typography, guidelines) |
| `/free-tools` | AI image generator, compressor, e-book vault |
| `/solutions/[slug]` | 8 programmatic landing pages (see `src/lib/solutions.ts`) |
| `/admin/login` | Admin sign-in (noindex) |
| `/admin` | Admin dashboard, quotes, trials, downloads (auth-guarded) |
| `/api/health` | Public health check (pings the database, never cached) |
| `/api/generate-image` | `POST` AI image generation (Zod-validated, rate-limited) |
| `/sitemap.xml` · `/robots.txt` · `/opengraph-image` | Generated SEO files |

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

# 5. Start development server
npm run dev            # http://localhost:3000
```

> The real `.env` is gitignored and must never be committed. Only `.env.example` (placeholders) belongs in git.

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL via the **transaction-mode pooler** (port 6543, `?pgbouncer=true`), used by the running app |
| `DIRECT_URL` | Yes | PostgreSQL via the **session-mode pooler** (port 5432), used by Prisma migrations |
| `ADMIN_EMAIL` | Yes (for `/admin`) | The single admin login email |
| `ADMIN_PASSWORD_HASH` | Yes (for `/admin`) | bcrypt hash (cost 12) of the admin password, generate with the helper below |
| `SESSION_SECRET` | Yes (for `/admin`) | JWT signing secret, minimum 32 characters |

Generate the admin password hash and a session secret:

```bash
node scripts/hash-admin-password.mjs '<your-password>'
openssl rand -base64 48    # SESSION_SECRET
```

## Database

Prisma schema (`prisma/schema.prisma`) over Supabase PostgreSQL. **Row Level Security is enabled on every public table**; the app connects as the `postgres` role (BYPASSRLS via Prisma), while anon/Data-API access gets zero rows.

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

Single-admin authentication guarding `/admin`, there is intentionally **no public sign-up**.

- **Login:** `/admin/login` → server action (`src/lib/auth-actions.ts`) → bcrypt verify → HS256 JWT (jose) in an **httpOnly, SameSite=Lax** cookie (Secure in production, 7-day expiry)
- **Guard:** `src/proxy.ts` redirects unauthenticated `/admin/*` to login; pages re-verify server-side via `requireAdmin()` (`src/lib/auth.ts`)
- **Brute-force protection:** 5 attempts / 10 minutes / IP, one generic error message, timing-equalized credential check, failed attempts logged (never the password)
- **Dashboard:** latest quotes, free trials and downloads with counts, plus logout
- **Rotate credentials:** regenerate `ADMIN_PASSWORD_HASH` with `scripts/hash-admin-password.mjs` (max 72 bytes); rotating `SESSION_SECRET` invalidates all existing sessions

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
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

- `src/lib/auth.test.ts`, session round-trip, tamper/wrong-secret/expiry rejection, credential accept/reject, unconfigured fail-closed
- `src/lib/actions.test.ts`, Zod validation of quote/trial forms (incl. https-only sample-link guard)
- `src/lib/rate-limit.test.ts`, sliding window + spoof-resistant client-IP derivation
- `src/lib/store.test.ts`, Prisma mapping (JSON-encoded modules) and capacity guard
- `src/app/api/health/route.test.ts`, 200 / 503(ping failure) contract
- `src/app/api/generate-image/route.test.ts`, 400 validation, data-URL success, no provider-error leakage
- `src/components/seo/JsonLdSchema.test.tsx`, Person schema fields
- `src/components/studio/ServiceGallery.test.tsx`, category tabs render/switch with accessibility attributes

Run locally:

```bash
npx tsc --noEmit   # type check
npm run lint       # ESLint
npx vitest run     # unit/component tests
npm run build      # production build
```

## Security

- **Passwords:** bcrypt cost 12 with a fresh random salt per hash; plaintext is never stored or logged
- **Sessions:** HS256 JWTs via WebCrypto keys, httpOnly cookie, `Secure` in production, 7-day expiry, fail-closed without `SESSION_SECRET`
- **Transport/headers:** CSP, `X-Frame-Options: DENY`, `nosniff`, strict Referrer-Policy, Permissions-Policy, **HSTS** (1 year, subdomains), and `Cache-Control: no-store` on `/admin/*` (`next.config.ts`)
- **Input:** Zod validation on every server action and API route; Prisma parameterized queries only; sample links restricted to `https://`
- **Rate limiting:** login 5/10 min, form submissions 8/10 min, image generation 6/5 min per IP (rightmost proxy hop, spoof-resistant)
- **Errors:** generic client messages; provider/internal details logged server-side only
- **Structured data:** JSON-LD serialized with `<`/`>` escaping (no `</script>` breakout)
- **Secrets:** environment-only, `.env` gitignored, placeholders in `.env.example`, credential-file patterns blocked in `.gitignore`

## Project Structure

```
rhasan-studio/
├ .github/workflows/ci.yml   # lint → types → tests → build
├ prisma/
│   ├ schema.prisma          # 5 models (3 transactional + 2 catalog)
│   ├ migrations/            # init → enable_rls → full_database
│   └ seed.ts                # idempotent catalog seed (tsx)
├ public/
│   ├ ebooks/                # downloadable PDFs
│   └ images/                # studio/founder imagery
├ scripts/
│   ├ hash-admin-password.mjs
│   ├ make_ebooks.py         # e-book generation
│   ├ make_before_after.py   # before/after asset generation
│   └ visual_qa*.sh          # visual QA helpers
├ src/
│   ├ app/                   # routes (pages, api, admin, sitemap, robots)
│   │   ├ admin/             # login + dashboard
│   │   ├ api/               # health · generate-image
│   │   └ solutions/[slug]/  # programmatic SEO pages
│   ├ components/
│   │   ├ admin/             # login form
│   │   ├ architecture/      # system blueprint SVG
│   │   ├ background/        # 3D sky + sky console
│   │   ├ brand/             # logo + icons
│   │   ├ dynamic/           # shared motion/layout primitives
│   │   ├ flow/              # shared bento pipeline diagram
│   │   ├ home/              # hero, bento, case studies, founder
│   │   ├ layout/            # navbar, footer, floating WhatsApp, sticky mobile CTA, scroll progress
│   │   ├ motion/            # reveal animations
│   │   ├ pricing/           # tiers + scope calculator
│   │   ├ seo/               # JSON-LD components
│   │   ├ studio/            # before/after slider, estimator, trial form
│   │   ├ three/             # neural-core canvas
│   │   ├ tools/             # AI generator, compressor, e-book vault
│   │   ├ ui/                  # final CTA, theme toggle, trust strip
│   │   └ work/                # interactive HRM/CRM/lead-gen demos + hand-rolled charts
│   ├ lib/
│   │   ├ actions.ts         # quote/trial/ebook server actions
│   │   ├ auth.ts            # admin credentials + session guard
│   │   ├ auth-actions.ts    # login/logout actions
│   │   ├ session.ts         # JWT sign/verify (jose)
│   │   ├ store.ts           # Prisma data access
│   │   ├ prisma.ts          # async Prisma factory (Node pooler / Workers Hyperdrive wasm)
│   │   ├ rate-limit.ts      # sliding-window limiter + client IP
│   │   ├ solutions.ts       # 8-entry SEO catalog (seed source)
│   │   └ ebooks.ts          # e-book catalog (seed source)
│   └ proxy.ts               # /admin route guard (Next 16 Proxy)
└ package.json
```

## Google Maps & Local Visibility

On-site signals are in place: `ProfessionalService` + `Person` schema with geo coordinates (25.64583, 88.77866, Chirirbandar, Dinajpur 5240, Rangpur) and a `hasMap` Google Maps link, visible map links in the footer and about page, and an entity summary in `/llms.txt`.

**Remaining owner-only step**: create a free Google Business Profile at [business.google.com](https://business.google.com):

1. Business name: `RhasanStudio (Rhasan@dev)`
2. Categories: Web designer (primary), Software company
3. Service areas: Dinajpur, Rangpur, Bangladesh + remote worldwide (service-area business, no street address needs to be shown)
4. Website: your live URL · Phone/WhatsApp and email: same as in the footer
5. Add photos (workspace, founder, project screenshots) and complete Google's verification
6. Ask happy clients for Google reviews, profile completeness + reviews are the main local ranking levers beyond this codebase

## Deployment

### Cloudflare Workers (live)

Production runs on **Cloudflare Workers** via [vinext](https://github.com/cloudflare/vinext) (the existing Next.js app builds alongside it unchanged): **https://rhasanstudio.rakibul-kimi-batch.workers.dev**, also deployed automatically by Cloudflare Workers Builds on every push to `main` (Worker name in `cloudflare.config.ts` must stay `rhasanstudio` to match the Git-connected build project)

- **Config:** `cloudflare.config.ts` (Worker `rhasanstudio`, static-assets cache, Cloudflare Images, Hyperdrive binding) + `vite.config.ts` (vinext + Cloudflare plugins). Build output under `.cloudflare/` is gitignored.
- **Database:** Prisma runs on the pg driver adapter fed by the **Hyperdrive** binding (`HYPERDRIVE`), which pools the Supabase origin (session pooler). The client is generated with `engineType = "library"` + `driverAdapters` preview so it executes in workerd (see `src/lib/prisma.ts`).
- **Secrets** (values live in `.env`, never in git): declared with `bindings.secret()` in the config and uploaded once:
  `cf workers secrets update ADMIN_EMAIL --worker rhasanstudio --text <value>` (same for `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`, `DATABASE_URL`)
- **Deploy:** `npm run deploy:vinext` (requires `cf auth login` or `CLOUDFLARE_API_TOKEN`)
- **Main domain `rhasanstudio.is-a.dev` (activation pending owner PR):** the zone already exists in the owner's Cloudflare account (status pending, NS `leia/lloyd.ns.cloudflare.com`); the registration file in [`docs/free-domain/`](docs/free-domain/README.md) now requests NS delegation to that zone and must be submitted by the GitHub owner personally (is-a.dev policy). After merge the zone activates and the already-canonical is-a.dev URLs serve the site via the pre-provisioned Worker route + proxied apex record, with no code change.
- **Local Worker preview:** `npm run build:vinext && npm run start:vinext`, with `CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE` set to your session-pooler URL (`?sslmode=require`) so the local Hyperdrive binding can reach the database. Copy `.dev.vars.example` to `.dev.vars` for local secret values. (In vinext dev/preview the admin login may report “not configured”, test auth locally with `npm run dev` (Next.js), which reads `.env` directly; deployed secrets are authoritative.)

### Node.js (alternative)

1. Set all variables from [.env.example](.env.example) in your host (never commit the real `.env`).
2. `npm install`, the `postinstall` hook runs `prisma generate`.
3. Apply migrations: `npx prisma migrate deploy` (uses `DIRECT_URL`).
4. Optionally seed the catalog: `npm run db:seed`.
5. `npm run build && npm run start` on any Node.js 22+ host, instances are stateless apart from in-memory rate-limit buckets.

## Content Management

Pages render statically from code catalogs. To change content:

1. Edit `src/lib/solutions.ts` (solutions) or `src/lib/ebooks.ts` (e-books).
2. Re-run `npm run db:seed` to mirror the change into the `Solution`/`Ebook` tables (upserts by slug; reorder by editing array order).

## CI/CD

`.github/workflows/ci.yml` runs on every push and pull request (Node 22): `npm ci` → lint → `tsc --noEmit` → Vitest → production build. The build needs no secrets, since it never connects to the database at build time.

## Flagship Projects

1. **[OllamoMUI](https://ollamomui.vercel.app/)**, free local LLM proxy (OpenAI/Anthropic/Groq/DeepSeek support)
2. **[GradBridge](https://grad-bridge-beta.vercel.app/)**, AI agent workspace for CS graduates
3. **ClippingBD Pipeline**, enterprise e-commerce visual post-production workflow

---

<div align="center">

Built with **Next.js 16 · React 19 · Prisma 6 · Supabase PostgreSQL**

</div>
