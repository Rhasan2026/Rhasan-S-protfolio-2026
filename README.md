# rhasan-studio

> **"Obsidian Cyber-Minimalist" AI & engineering agency site** — Next.js 16 / React 19 app for full-stack web, Rust, AI SaaS, Three.js experiences, SEO/GEO, and image post-production, led by **Rakibul Hasan (`Rhasan@dev`)**.

Fixed prices **$650–$20,000**, **$0.25/image** post-production, and a **60-day free maintenance warranty** on web/software tiers.

## Stack (what actually runs)

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components) + React 19 + TypeScript (strict)
- **Styling/motion:** Tailwind CSS 4, Framer Motion, Lucide icons
- **3D & diagrams:** Three.js / React Three Fiber (lazy-loaded sky + neural core), XYFlow pipelines
- **Data:** Prisma ORM on Supabase PostgreSQL — runtime via transaction pooler (`DATABASE_URL`, port 6543, `pgbouncer=true`), migrations via session pooler (`DIRECT_URL`, port 5432)
- **Forms:** Server Actions with Zod validation + per-IP rate limiting (`src/lib/actions.ts`, `src/lib/store.ts`)
- **AI image tool:** `POST /api/generate-image` via the Z-AI SDK, rate-limited (6 / 5 min / IP)
- **SEO:** metadata/canonicals, JSON-LD (Person/Service/FAQ), `robots.ts`, `sitemap.ts`, 8 programmatic `/solutions/*` pages
- **Tests:** Vitest + Testing Library — scoped to `src/` in `vitest.config.mts`

## Routes

`/` · `/services` · `/studio` · `/growth` · `/free-tools` · `/about` · `/solutions/[slug]` (8 slugs) · `/api/health` · `/api/generate-image` · `/admin` (auth-guarded)

## Admin authentication

Single-admin login at `/admin/login` protects the dashboard (latest quotes, trials, downloads). Credentials live in env only: `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH` (bcrypt, cost 12), `SESSION_SECRET` (≥32 chars) — see `.env.example`. Rotate the password anytime with `node scripts/hash-admin-password.mjs '<new-password>'` (bcrypt cost 12, fresh random salt per hash, max 72 bytes) and update `ADMIN_PASSWORD_HASH`. Rotating `SESSION_SECRET` invalidates all existing admin sessions. Login is rate-limited (5 attempts / 10 min / IP) with a generic error; sessions are HS256 JWTs in an httpOnly cookie (7 days), enforced by `src/proxy.ts` plus server-side `requireAdmin()` checks.

## Quick start

```bash
cp .env.example .env     # fill in your Supabase pooler URLs + password
npm install              # postinstall runs `prisma generate`
npx prisma migrate dev   # applies migrations via DIRECT_URL
npm run dev              # http://localhost:3000
```

Never commit `.env`. For throwaway SQLite-only QA, flip the datasource provider in `prisma/schema.prisma` back to `"sqlite"` with `DATABASE_URL="file:./dev.db"` (and drop `directUrl`).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` / `npm run build` / `npm start` | Next.js dev / production build / serve |
| `npm run lint` | ESLint (app source only) |
| `npx tsc --noEmit` | Type check |
| `npx vitest run` | Unit/component tests in `src/` |
| `npm run prisma:migrate` / `prisma:studio` | DB migrations / Prisma Studio |
| `npm run db:seed` | Seed catalog tables (`Solution`, `Ebook`) from `src/lib` data — idempotent upserts by slug; never touches lead/download tables |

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
