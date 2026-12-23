# Rhasan Studio 2026

Premium image post-production, SEO, and generative engine optimization studio.

## System Architecture

```mermaid
graph TD
    User((User)) -->|Browser| UI[Next.js App Router]
    UI -->|Data| Postgres[(Supabase PostgreSQL)]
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
- **Framework**: Next.js 16.5.3 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **3D/Animation**: Three.js, @react-three/fiber, Framer Motion
- **Database**: Supabase PostgreSQL + Prisma ORM

## Security & Compliance
- **Authentication**: (Planned) bcrypt implementation for password hashing
- **Environment**: Secrets managed via `.env` (excluded from git)
- **PII**: Local development persistence via `src/lib/store.ts` (JSON-backed, non-persistent in production)

## Commands
- `npm run dev` — Start development
- `npm run build` — Optimized production build
- `npm test` — Run full test suite (Vitest + RTL)
