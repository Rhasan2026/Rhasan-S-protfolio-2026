# Fix All Audit Findings Implementation Plan

> **Status (2026-12-27): Implemented.** All confirmed findings fixed across the Dec 25–27 security, performance, theme and SEO passes. Historical plan retained as a record — shipped state is described in `README.md` (Security/Performance/SEO sections).

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix every confirmed finding from the 2026-12-25 full-codebase audit: repo hygiene, tooling scope, production persistence, missing tests, bundle weight, dead code, and docs drift.

**Architecture:** Keep the existing app/structure. Wire the already-present Prisma schema (SQLite locally via `DATABASE_URL=file:./dev.db`, PostgreSQL datasource flip for production) behind the existing `store` interface so server actions keep working. Scope ESLint/Vitest to `src/`, ignore tooling junk at the git level, lazy-load the Three.js sky, and prove everything with tests + build.

**Tech Stack:** Next.js 16.5.3, React 19, Prisma 6.4, Vitest 5, ESLint 10, Tailwind 4.

**Assumptions (decisions left open by the audit questions):** native execution in this session; SQLite/Prisma locally; one final commit containing the flattened layout plus these fixes.

## Global Constraints

- No behavior change to forms/API contracts (`ActionResult`, `/api/health` JSON shape, `/api/generate-image` responses).
- `src/` must end lint-clean, type-clean, test-green, and `next build`-green.
- No secrets, `.claude/`, `.next/`, `*.db`, logs, or `data/` in git.

## Review Focus

- Health endpoint on a fresh deploy (no `data/` dir): must report DB status, not a missing folder.
- `selectedModules` round-trip: array in the action, JSON string in SQLite `String` column.
- Rate limiter: spoofed left-most `x-forwarded-for` entries must not bypass limits.
- Lazy sky: page must still render if the Three.js chunk loads slowly/fails.
- Git staging after flatten: `.env` and `.claude/` must not be staged.

---

### Task 1: Repo hygiene (.gitignore, .env.example, dead files)

**Files:**
- Modify: `.gitignore` (node_modules, .next, .env*, *.db*, *.log, data/, .claude/, .serena/, coverage, tsbuildinfo)
- Create: `.env.example` (`DATABASE_URL="file:./dev.db"` + Postgres flip note)
- Delete: `src/components/ui/PageSkeleton.tsx`, `check_completeness.sh`, `public/{file,globe,next,vercel,window}.svg` (verify zero references first)
- Untrack: `.env` (`git rm --cached .env`)

- [ ] Grep for references to each deletion candidate; delete only if unreferenced.
- [ ] Write `.gitignore` + `.env.example`; `git rm --cached .env`.
- [ ] Verify: `git check-ignore` passes for `.env`, `.claude/x`, `prisma/dev.db`, `dev.log`; `git status` shows no `.claude/` entries.

### Task 2: Tooling scope (ESLint, Vitest, CI)

**Files:**
- Modify: `eslint.config.mjs` — add `.claude/**`, `upload/**`, `download/**` to `globalIgnores`
- Modify: `vitest.config.mts` — `include: ['src/**/*.test.{ts,tsx}']`, exclude node_modules/.claude
- Create: `.github/workflows/ci.yml` — `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npx vitest run`, `npm run build`

- [ ] Edit both configs; create CI.
- [ ] Verify: full `npm run lint` and bare `npx vitest run` both pass (previously failed only on stray copies).

### Task 3: Prisma persistence (store + health) — TDD

**Files:**
- Create: `src/lib/prisma.ts` (global-cached `PrismaClient`)
- Rewrite: `src/lib/store.ts` (same exported types + `store.save*` API; `selectedModules` JSON-encoded; 500-row cap → `StoreFullError`)
- Modify: `src/app/api/health/route.ts` (DB `SELECT 1` ping; keep response shape)
- Modify: `package.json` (`@prisma/client` → dependencies; add `"postinstall": "prisma generate"`)
- Modify: `prisma/schema.prisma` (document JSON-string `selectedModules`)
- Test: `src/lib/store.test.ts`, `src/app/api/health/route.test.ts` (mock `@/lib/prisma` boundary only)

- [ ] Write failing store/health tests; run to confirm RED.
- [ ] Implement Prisma store + health check; run GREEN.
- [ ] `npx prisma generate`; smoke a real save against local SQLite.

### Task 4: Security-path tests (rate-limit, actions, generate-image) — TDD

**Files:**
- Create: `src/lib/rate-limit.test.ts` (rightmost XFF wins; window/limit behavior)
- Create: `src/lib/actions.test.ts` (validation rejects bad email/short brief/non-https sampleLink without calling store; valid input calls store)
- Create: `src/app/api/generate-image/route.test.ts` (invalid body → 400; valid → data URL via mocked SDK)

- [ ] Write tests against current behavior (characterization); confirm they pin real behavior.
- [ ] Fix anything they expose in production code; keep suite green.

### Task 5: Bundle + images

**Files:**
- Modify: `src/components/background/SiteBackground.tsx` — `next/dynamic` (ssr:false) for `NeonNightSky3D` and `SkyConsole`
- Modify: `src/components/studio/BeforeAfterSlider.tsx` — `next/image` with `fill` (drop eslint-disable)
- Keep: blob/data-URL `<img>` previews (ImageCompressor, AiImageGenerator) — optimization N/A, comment already justifies.

- [ ] Apply edits; verify build still passes and slider alt text/ARIA unchanged.

### Task 6: Sitemap + README truthfulness

**Files:**
- Modify: `src/app/sitemap.ts` — remove per-build `lastModified: new Date()`
- Rewrite: `README.md` — actual stack (Next.js/Prisma/SQLite→Postgres/Z-AI gateway), env setup, scripts (lint/test/build), routes. No FastAPI/pgvector/Supabase claims.

- [ ] Edit both; verify sitemap output has no `lastmod` churn.

### Task 7: Full verification + commit

- [ ] `npx tsc --noEmit`, `npm run lint`, `npx vitest run`, `npm run build`, `npm audit --omit=dev` — all green.
- [ ] `git add -A`; inspect staged list (no `.env`, `.claude/`, `.next/`, `*.db`, `*.log`); commit with a descriptive message covering the flatten + fixes.
- [ ] Report remaining residuals honestly (CSP `unsafe-inline`, in-memory rate limiter at scale, Postgres flip steps).
