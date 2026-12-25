# rhasan-studio

> **"Obsidian Cyber-Minimalist" AI & engineering agency site** — Next.js 16 / React 19 app for full-stack web, Rust, AI SaaS, Three.js experiences, SEO/GEO, and image post-production, led by **Rakibul Hasan (`Rhasan@dev`)**.

Fixed prices **$650–$20,000**, **$0.25/image** post-production, and a **60-day free maintenance warranty** on web/software tiers.

## Stack (what actually runs)

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components) + React 19 + TypeScript (strict)
- **Styling/motion:** Tailwind CSS 4, Framer Motion, Lucide icons
- **3D & diagrams:** Three.js / React Three Fiber (lazy-loaded sky + neural core), XYFlow pipelines
- **Data:** Prisma ORM — SQLite locally (`DATABASE_URL=file:./dev.db`), PostgreSQL in production (datasource flip in `prisma/schema.prisma`)
- **Forms:** Server Actions with Zod validation + per-IP rate limiting (`src/lib/actions.ts`, `src/lib/store.ts`)
- **AI image tool:** `POST /api/generate-image` via the Z-AI SDK, rate-limited (6 / 5 min / IP)
- **SEO:** metadata/canonicals, JSON-LD (Person/Service/FAQ), `robots.ts`, `sitemap.ts`, 8 programmatic `/solutions/*` pages
- **Tests:** Vitest + Testing Library — scoped to `src/` in `vitest.config.mts`

## Routes

`/` · `/services` · `/studio` · `/growth` · `/free-tools` · `/about` · `/solutions/[slug]` (8 slugs) · `/api/health` · `/api/generate-image`

## Quick start

```bash
cp .env.example .env     # DATABASE_URL="file:./dev.db"
npm install              # postinstall runs `prisma generate`
npx prisma migrate dev   # creates prisma/dev.db locally
npm run dev              # http://localhost:3000
```

Production: set `DATABASE_URL` to Postgres, change the Prisma datasource provider to `"postgresql"`, migrate, and deploy.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` / `npm run build` / `npm start` | Next.js dev / production build / serve |
| `npm run lint` | ESLint (app source only) |
| `npx tsc --noEmit` | Type check |
| `npx vitest run` | Unit/component tests in `src/` |
| `npm run prisma:migrate` / `prisma:studio` | DB migrations / Prisma Studio |
| `npm run db:seed` | Seed (from `prisma/seed` config) |

CI (`.github/workflows/ci.yml`) runs lint → types → tests → build on every push/PR.

## Project structure

- `src/app/` — routes, layouts, API handlers, `robots.ts`/`sitemap.ts`
- `src/components/` — layout, home, flow diagrams, studio tools, SEO, background
- `src/lib/` — server actions, Prisma store, rate limiter, solutions data
- `prisma/` — schema + migrations (SQLite local / Postgres prod)
- `scripts/` — Python/Shell helpers for eBook and before/after asset generation

## Flagship projects

1. **[OllamoMUI](https://ollamomui.vercel.app/)** — free local LLM proxy (OpenAI/Anthropic/Groq/DeepSeek support)
2. **[GradBridge](https://grad-bridge-beta.vercel.app/)** — AI agent workspace for CS graduates
3. **ClippingBD Pipeline** — enterprise e-commerce visual post-production workflow
