# Rhasan Studio 2026

Premium image post-production, SaaS engineering, and generative engine optimization studio.

This site is the live portfolio of Rhasan Studio — a fixed-price, 60-day-maintenance studio that ships production-grade SaaS, retouches e-commerce catalogs at $0.25/image, and builds the SEO/GEO/AEO surface that wins both Google and AI answer engines. It is built on Next.js 16 with React Server Components, Prisma ORM, and a data-catalog-driven set of programmatic solution pages.

## System Architecture

```mermaid
graph TD
    User((User)) -->|Browser| UI[Next.js App Router]
    UI -->|Data| Postgres[(PostgreSQL / SQLite)]
    UI -->|Compute| ThreeJS[Three.js Neural Core]
    UI -->|SEO/GEO| AEO[Generative Engine Optimization]

    subgraph "Studio Services"
        UI -->|Flow| Pipeline[Retouching Pipeline]
    end

    subgraph "Tools & Growth"
        UI -->|Lead Capture| Tools[AI Tools & Ebooks]
        UI -->|Optimization| Growth[Performance Analytics]
    end
```

## Tech Stack

- **Framework**: Next.js 16.5.3 (App Router, React 19, TypeScript strict)
- **Styling**: Tailwind CSS 4, "Obsidian Cyber-Minimalist" dark design system
- **3D/Animation**: Three.js, @react-three/fiber, Framer Motion 15
- **Database**: Prisma ORM — SQLite (`dev.db`) for local QA, PostgreSQL for production
- **Payments**: Stripe (Checkout, Payment Intents, idempotent webhooks)
- **Auth/Security**: Zod validation at the edge, server-side permission checks, Cloudflare WAF
- **Testing**: Vitest 5 + React Testing Library, ESLint 10

## Database

Data is accessed through Prisma ORM from a single schema in `prisma/schema.prisma`. Migrations live in `prisma/migrations/` and are committed to git.

- **Local QA**: SQLite (`DATABASE_URL=file:./dev.db`) — one `npm run db:migrate` gets a new contributor productive with no database service.
- **Production**: flip the `datasource` provider to `postgresql` and point `DATABASE_URL` / `DIRECT_URL` at Supabase or another managed Postgres. The model structures map 1:1, so local and production never disagree about types or nullability.
- **Persistence layer**: `src/lib/store.ts` wraps the Prisma client (with the standard dev/global singleton pattern) and backs `src/lib/actions.ts` for quote requests, free-trial submissions, and ebook downloads.

## Security & Compliance

- **Validation**: every request that touches the database is validated with Zod at the edge, then re-checked against the caller's permissions before any write.
- **Stripe**: the client never tells the server what to charge. Webhook handlers verify signatures, key processed events by event ID, and refuse duplicates.
- **Secrets**: environment variables (`.env`) are excluded from git via `.gitignore`.
- **PII**: persisted only in the database, never in client-side state or logs.

## Commands

- `npm run dev` — Start the development server
- `npm run build` — Optimized production build (also runs TypeScript)
- `npm start` — Serve the production build
- `npm test` — Run the full test suite (Vitest + RTL)
- `npm run lint` — Run ESLint

## Database commands

- `npm run db:migrate` — Apply migrations to the local SQLite database
- `npm run db:studio` — Open Prisma Studio against the local database

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home — hero, six engineering pillars, case studies, live pipeline, founder spotlight |
| `/about` | Founder profile and credentials |
| `/services` | Service catalog and pricing tiers |
| `/studio` | Image post-production gallery, estimator, guarantees, free trial |
| `/growth` | SEO/GEO/AEO and analytics services |
| `/free-tools` | AI tools and ebook downloads |
| `/blog` | Blog index (3 posts) |
| `/blog/[slug]` | Individual blog post with JSON-LD BlogPosting schema |
| `/solutions/[slug]` | Eight programmatic solution pages |

## Blog

Posts live in `src/lib/blog.ts` as a typed `BLOG_POSTS` array. Each post carries its own title, description, date, read time, tags, body blocks, and FAQ entries. The post renderer in `src/app/blog/[slug]/page.tsx` renders headings, paragraphs, and bullet lists, and emits JSON-LD `BlogPosting` schema with the canonical URL. The sitemap is generated from the same post data, so the sitemap and the routes never drift.