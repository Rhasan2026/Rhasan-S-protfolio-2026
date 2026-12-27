# MASTER AI AGENT SPECIFICATION: FULL-STACK, DEVOPS, AI SAAS, 3D & VISUAL STUDIO AGENCY

> **Status (2026-12-27): Implemented and live.** This is the original master specification the site was built from, retained as the historical intent record. Where the body differs from the shipped site, `README.md` is the current truth — notably the starting price (body mentions an $800 estimator tier; shipped fixed-price builds start at **$650**) and the canonical domain (shipped: the Cloudflare Workers URL in README).


> **Target Output:** Production-grade, multi-page, ultra-premium agency web application (`Next.js 16 + React 19 + TypeScript + Tailwind CSS + Three.js + Prisma ORM + Supabase PostgreSQL + Rust/FastAPI Microservice Architecture`)
> **Founder & Lead Architect:** Rakibul Hasan (`Rhasan@dev`)
> **Execution Rule:** Build every route, interactive module, Prisma schema, server action, JSON-LD SEO/GEO/AEO metadata layer, and UI component cleanly with zero placeholder stubs or `TODO` comments.

---

## 1. EXECUTIVE SUMMARY & AGENCY POSITIONING

Build a high-converting, multi-page digital engineering and creative post-production agency platform led by **Rakibul Hasan (`Rhasan@dev`)**. The platform combines **enterprise software & AI SaaS engineering** with **high-volume visual post-production** and **free utility lead-magnets** (Free AI Image Generator, Free Engineering E-Books, Browser Image Optimizer).

### Core Value Propositions (Highlight Above the Fold & Across Pricing)
1. **End-to-End Ownership:** From domain registration, DNS, Cloudflare SSL/WAF, and Supabase PostgreSQL architecture to Rust/Python APIs, RAG pipelines, and CI/CD deployment.
2. **Attractive, Transparent Pricing ($0.25/image & $299–$20,000 Software):** Low-friction entry tiers for startups and e-commerce brands scaling into multi-tenant AI SaaS systems.
3. **Full Search Dominance (SEO + GEO + AEO):** Built-in Technical SEO, Programmatic SEO, Generative Engine Optimization (ChatGPT, Gemini, Perplexity citations), and Answer Engine Optimization (JSON-LD Schema).
4. **60-Day Free Post-Launch Maintenance Warranty:** **2 full months of free bug fixes, uptime monitoring, dependency security patches, and minor tweaks** included on every web and software tier.

---

## 2. FOUNDER & LEAD DEVELOPER PROFILE (STRICTLY GROUNDED DATA)

Embed these exact verified details on the **`/about` (Founder Profile)** page, the **Home Page Founder Spotlight**, and the **Structured Data (`Person` & `Organization` JSON-LD)**:

- **Full Name:** Rakibul Hasan (`Rhasan@dev`)
- **Title:** Senior Full-Stack Developer, AI/RAG Systems Architect & Studio Lead
- **Location:** Dhaka & Chirirbandar, Dinajpur 5240, Bangladesh (Serving Global Remote Clients)
- **Portrait Image Path:** `/images/rakibul-hasan.png` *(Formal navy suit portrait provided by user)*
- **Direct Contact Channels:**
  - **Email:** `rbkhan00009@gmail.com` | `rhasan211068@bscse.uiu.ac.bd`
  - **Phone / WhatsApp:** `+880 1774-471120` | `+880 1624-319120`
  - **GitHub:** `https://github.com/rbkhan007` (20+ open-source & production repositories)
  - **Live Portfolio:** `https://rhasan-dev-bd-com.vercel.app/`
  - **Social:** `https://www.facebook.com/rakibul.hassan.269825`
- **Education & Academic Background:**
  - **BSc in Computer Science & Engineering (CSE):** United International University (UIU), Dhaka (Enrolled, Class of 2027)
  - **HSC (Science / Computer Science):** Amena-Baki Residential Model School & College (GPA 4.94 / 5.00)
  - **SSC (Science):** Barabaul High School (GPA 5.00 / 5.00)
- **Verified Experience & Career Track Record:**
  1. **Independent Full-Stack & AI Developer (Freelance / Consultant)** *(Apr 2023 – Present)*: Delivered 20+ production-grade web and cross-platform desktop applications deployed on Vercel and self-managed Linux servers; integrated 26+ AI models (DeepSeek, OpenAI, Gemini, Groq, Anthropic) and RAG pipelines with `pgvector`.
  2. **Developer — ClippingBD** *(Oct 2025 – Mar 2026)*: Designed full-stack application modules, built Python/FastAPI workflows, conducted code reviews, mentored junior engineers, and managed CI/CD deployment pipelines.
  3. **Full-Stack Software Developer — CODERSOFT** *(Apr 2023 – Mar 2024)*: Engineered Next.js and Python FastAPI systems, modular architectures, database query optimizations, and secure third-party API integrations.
- **Verified Flagship Projects (Display as Interactive Case Studies):**
  1. **OllamoMUI** (`https://ollamomui.vercel.app/`): #1 Free Ollama- and OpenAI-compatible Local LLM Proxy routing 26+ free AI models (OpenRouter, OpenAI, Anthropic, Groq, DeepSeek, Gemini) with PostgreSQL `pgvector` RAG, persistent memory, and analytics dashboard.
  2. **GradBridge** (`https://grad-bridge-beta.vercel.app/`): Production multi-user AI agent workspace for CS & Software Engineering graduates featuring RAG-powered chat, safe diff-approved file editing, curated knowledge bases, and persistent career memory.
  3. **ClippingBD Studio Pipeline:** Enterprise e-commerce visual post-production workflow combining manual hand-drawn clipping paths, ghost mannequin, retouching, and automated Python FastAPI delivery.

---

## 3. VISUAL IDENTITY & "CYBER-MINIMALIST OBSIDIAN" DESIGN SYSTEM

Create a dark-mode aesthetic inspired by Linear, Vercel, and Raycast—avoiding generic bright-blue corporate templates.

### Color Tokens (`tailwind.config.ts` / CSS Variables)
- **Background Primary:** `#09090B` (Obsidian Black) with subtle `40px` architectural dot-grid overlay (`rgba(255,255,255,0.03)`)
- **Surface Cards:** `#111114` with `1px solid rgba(255, 255, 255, 0.08)` border and radial mouse-tracking spotlight hover (`#06B6D4` at 12% opacity)
- **Primary Brand Accent:** `#06B6D4` (Electric Cyan)
- **Secondary Accent:** `#6366F1` (Indigo Glow)
- **Success / Live Status Badge:** `#10B981` (Emerald Pulse)
- **Typography Hierarchy:**
  - Headings: `Plus Jakarta Sans` (`tracking-[-0.03em]`, bold/extrabold)
  - Body Copy: `Inter` (`#A1A1AA` for secondary copy, `#FAFAFA` for primary text)
  - Technical Tags / Pricing / Latency Metrics: `JetBrains Mono`

---

## 4. COMPLETE DIRECTORY & FILE STRUCTURE

```text
agency-platform/
├── prisma/
│   └── schema.prisma                  # PostgreSQL + pgvector data models
├── public/
│   ├── images/
│   │   └── rakibul-hasan.png          # Founder portrait
│   └── ebooks/                        # Downloadable PDF guides
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Global dark theme, fonts, Navbar, Footer, JSON-LD
│   │   ├── page.tsx                   # Route 1: Home & Conversion Hub (Three.js Hero)
│   │   ├── services/
│   │   │   └── page.tsx               # Route 2: Full-Stack, Rust, 3D, DevOps & AI SaaS + Quote Calculator
│   │   ├── studio/
│   │   │   └── page.tsx               # Route 3: Pro Image Post-Production ($0.25/img + Free Trial)
│   │   ├── growth/
│   │   │   └── page.tsx               # Route 4: SEO, GEO & AEO Search Dominance
│   │   ├── free-tools/
│   │   │   └── page.tsx               # Route 5: Free AI Image Gen, Free E-Books & WebP Optimizer
│   │   ├── about/
│   │   │   └── page.tsx               # Route 6: Founder Profile (Rakibul Hasan / Rhasan@dev)
│   │   ├── api/
│   │   │   └── generate-image/
│   │   │       └── route.ts           # Free AI Image Generation endpoint (multi-model gateway)
│   │   ├── sitemap.ts                 # Dynamic XML sitemap for SEO
│   │   └── robots.ts                  # Search & AI crawler rules (GPTBot, ClaudeBot, Googlebot)
│   ├── components/
│   │   ├── three/
│   │   │   └── HeroNeuralCore.tsx     # Interactive Three.js / React Three Fiber 3D mesh
│   │   ├── layout/
│   │   │   ├── Navbar.tsx             # Floating glassmorphic pill navigation + mobile drawer
│   │   │   └── Footer.tsx             # Multi-column links, status indicator, contact info
│   │   ├── home/
│   │   │   ├── HeroSection.tsx        # 3D Hero + interactive live system switcher
│   │   │   ├── BentoCapabilities.tsx  # Asymmetric Bento Grid of all 6 agency pillars
│   │   │   ├── CaseStudies.tsx        # OllamoMUI, GradBridge & ClippingBD cards
│   │   │   └── FounderSpotlight.tsx   # Direct-with-architect trust section
│   │   ├── tools/
│   │   │   ├── AiImageGenerator.tsx   # Interactive Free AI Image Gen UI
│   │   │   ├── EbookVault.tsx         # Free E-Books library with instant modal download
│   │   │   └── ImageCompressor.tsx    # Client-side Canvas WebP/AVIF optimizer (0 server cost)
│   │   ├── pricing/
│   │   │   └── ScopeCalculator.tsx    # Interactive $800–$20,000 project estimator
│   │   └── seo/
│   │       └── JsonLdSchema.tsx       # Organization, Person, Service & FAQ structured data
│   └── lib/
│       ├── prisma.ts                  # Singleton Prisma Client
│       └── actions.ts                 # Type-safe Server Actions for leads, trials & downloads
```

---

## 5. MULTI-PAGE FUNCTIONAL SPECIFICATIONS

### Route 1: `/` — Home & Conversion Hub
1. **Interactive Three.js Hero (`HeroNeuralCore.tsx`):**
   - Render a lightweight, responsive 60fps Three.js (`@react-three/fiber`) wireframe icosahedron + floating cyan/indigo particle nodes that subtly react to mouse pointer movement.
   - **Headline:** *"We Engineer Production-Grade Web Apps, Rust & AI SaaS, 3D Experiences & Visual Studios."*
   - **Subheadline:** *"From domain & Cloudflare setup to Next.js, Prisma PostgreSQL, RAG pipelines, and Full SEO/GEO/AEO. Fixed-price builds from $650 to $20,000 with 2 Months Free Maintenance."*
   - **Interactive System Preview Tabs (Right/Center Hero):** Allow visitors to toggle live UI previews of:
     - *Tab 1:* **AI & RAG SaaS** (`pgvector` semantic search + 26-model LLM proxy latency `38ms`)
     - *Tab 2:* **Full-Stack + Rust API** (`Next.js 16 + Prisma + Supabase` type-safe schema & health)
     - *Tab 3:* **SEO / GEO / AEO Engine** (`100/100` Core Web Vitals + AI Answer Engine citation preview)
2. **Trust & Proof Strip:**
   - `20+ Production Apps Delivered` | `26+ AI Models Integrated` | `100/100 Core Web Vitals` | `2 Months Free Maintenance`
3. **Asymmetric Service Bento Grid:**
   - Card 1 (2-Col): **Full-Stack SaaS, Web Apps & Portals** (Next.js, TypeScript, Prisma ORM, Supabase PostgreSQL)
   - Card 2 (1-Col): **Rust & FastAPI High-Speed Backends** (Memory-safe microservices, CLI tools, WebAssembly)
   - Card 3 (1-Col): **AI Agents, RAG & Lead-Gen SaaS** (`pgvector`, custom knowledge bases, automated B2B enrichment)
   - Card 4 (1-Col): **Three.js 3D Interactive Web** (WebGL product configurators, shader backgrounds, interactive storytelling)
   - Card 5 (1-Col): **DevOps, Domain & Cloud Setup** (Custom domains, Cloudflare DNS/WAF, Docker, Linux VPS, GitHub Actions)
   - Card 6 (2-Col): **SEO, GEO & AEO + Pro Image Studio** (AI search ranking + $0.25/image e-commerce retouching)
4. **Flagship Case Studies:** Showcase **OllamoMUI**, **GradBridge**, and **ClippingBD Studio** with live URLs, stack tags, and architecture summaries.
5. **Founder Spotlight:** Display Rakibul Hasan's formal portrait, direct credentials, and *"Work Directly with the Lead Architect — No Agency Middlemen"* CTA.

### Route 2: `/services` — Engineering, Rust, 3D, DevOps & Interactive Quote Calculator
- **Comprehensive Pricing Tiers ($650 – $20,000):**
  - **Starter Launchpad ($650 – $1,800):** High-converting website or 3D Three.js landing page, Domain + SSL + Hosting setup, Full Technical SEO/GEO/AEO, **2 Months Free Maintenance**.
  - **Growth Full-Stack Web App ($1,800 – $5,500):** Next.js 16, Prisma ORM, Supabase PostgreSQL, Role-Based Access Control (RBAC), Stripe/Payment Gateways, Admin Dashboard, CI/CD, **2 Months Free Maintenance**.
  - **AI, RAG & Lead-Gen SaaS ($5,500 – $12,000):** Multi-tenant SaaS, `pgvector` RAG pipeline, multi-LLM gateway (OpenAI/DeepSeek/Gemini/Groq), automated lead scraper/enricher, usage billing, **2 Months Free Maintenance**.
  - **Enterprise Rust + Full-Stack Ecosystem ($12,000 – $20,000):** High-concurrency Rust/FastAPI microservices, Docker orchestration, Cloudflare Edge, Programmatic SEO (1,000+ pages), optional PySide6 desktop client, **2 Months Priority SLA Maintenance**.
- **Interactive Scope & Quote Calculator (`ScopeCalculator.tsx`):**
  - Interactive checkboxes/radio buttons allowing clients to select their Base Tier + Add-ons (`Rust Microservice +$1,500`, `Three.js 3D Scene +$900`, `Custom RAG Pipeline +$2,000`, `Lead-Gen Automation +$1,800`, `Domain + Cloudflare + DevOps Setup +$350`, `Programmatic SEO/GEO Pack +$800`).
  - Dynamically calculates total investment ($650–$20,000), estimated delivery weeks, and submits directly to PostgreSQL via `submitProjectQuote` Server Action.

### Route 3: `/studio` — Professional Image Post-Production Studio
- **Interactive Before/After Comparison Slider:** Let e-commerce and photography clients drag a slider to inspect crisp hand-drawn clipping paths, ghost mannequin, and studio color retouching.
- **Transparent Per-Image Pricing:**
  - **Hand-Drawn Clipping Path & Background Removal:** `$0.25 / image`
  - **Multi-Layer Color Correction & Product Retouching:** `$0.50 / image`
  - **Ghost Mannequin / Neck Joint:** `$0.85 / image`
  - **High-End Jewelry & Complex Hair Masking:** `$1.50 / image`
- **Free Trial Lead Magnet:** *"Test Our Quality First — Get 3 Images Edited 100% FREE in 6 Hours"* form connected to `submitFreeTrialImage` Server Action.

### Route 4: `/growth` — SEO, GEO & AEO Search Dominance
- Explain and sell modern 3-layer search visibility (**$299 – $950** packages):
  1. **Technical & Programmatic SEO:** Sub-second Core Web Vitals (`99+`), dynamic sitemaps, SSR/ISR architecture, automated long-tail landing pages.
  2. **GEO (Generative Engine Optimization):** Entity grounding, structured citations, and authoritative markdown/schema content engineered so ChatGPT, Perplexity, Gemini, and Claude recommend the client's brand.
  3. **AEO (Answer Engine Optimization):** `FAQPage`, `HowTo`, and `SoftwareApplication` JSON-LD schemas designed to capture Google Featured Snippets and voice search answers.

### Route 5: `/free-tools` — High-Traffic Lead-Generation Modules
Build three genuinely useful free tools on this page to attract organic traffic and convert visitors into paying agency clients:
1. **Free AI Image Generator (`AiImageGenerator.tsx`):**
   - Clean dark-mode studio UI with prompt textarea, style presets (*Photorealistic Product, 3D Isometric, Cyberpunk UI, Minimalist Logo*), aspect ratio selector (`1:1`, `16:9`, `9:16`), and instant PNG download.
   - Calls `/api/generate-image` (supports free/open provider endpoints via environment variables with graceful fallback demo mode if API keys are unset).
   - Displays a subtle conversion banner beneath generated images: *"Need custom AI SaaS pipelines or manual studio retouching at $0.25/img? Hire our team →"*
2. **Free Engineering & Growth E-Books Vault (`EbookVault.tsx`):**
   - Interactive cards with table-of-contents preview and instant download (logs email to `EbookDownload` table in Prisma):
     - *E-Book 1:* **The 2026 Full-Stack + RAG SaaS Architecture Playbook** (Next.js, Prisma, Supabase `pgvector`)
     - *E-Book 2:* **SEO, GEO & AEO Dominance: Ranking in Google & AI Search Engines**
     - *E-Book 3:* **High-Performance Web Engineering: Pairing Rust & Three.js with Next.js**
3. **Free Browser-Based Image Optimizer & WebP Converter (`ImageCompressor.tsx`):**
   - 100% client-side HTML5 Canvas image compressor & PNG/JPG-to-WebP converter (zero server cost, instant batch download) that funnels e-commerce store owners directly to `/studio`.

### Route 6: `/about` — Founder & Lead Developer Profile (`Rakibul Hasan`)
- **Hero Profile Card:** Features `/images/rakibul-hasan.png` (clean circular/rounded-2xl frame with subtle cyan ring), verified title, Dhaka/Dinajpur location badge, WhatsApp/Email/GitHub quick-action buttons, and availability status (`Open for Agency Projects & Enterprise Consulting`).
- **Career & Education Timeline:** Structured visual timeline detailing **ClippingBD**, **CODERSOFT**, **Independent Full-Stack & AI Consulting**, and **United International University (BSc in CSE)**.
- **Complete Technical Matrix:** Categorized skill badges covering:
  - *Frontend & 3D:* Next.js 16, React 19, TypeScript, Tailwind CSS, Three.js, Framer Motion
  - *Backend & Systems:* Rust, Python FastAPI, Node.js, PySide6 (Desktop), REST/GraphQL
  - *Database & AI:* Supabase, PostgreSQL, `pgvector`, Prisma ORM, RAG Pipelines, Multi-LLM Routing (OpenAI, DeepSeek, Gemini, Anthropic, Groq)
  - *DevOps & Search:* Docker, Linux VPS, Cloudflare DNS/WAF, GitHub Actions CI/CD, Technical SEO, GEO, AEO

---

## 6. DATABASE SCHEMA (`prisma/schema.prisma`)

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

model ProjectQuote {
  id              String   @id @default(cuid())
  clientName      String
  email           String
  whatsapp        String?
  serviceTier     String
  selectedModules String[]
  estimatedBudget Int
  timelineWeeks   Int
  projectBrief    String   @db.Text
  status          String   @default("NEW")
  createdAt       DateTime @default(now())
}

model FreeTrialImage {
  id              String   @id @default(cuid())
  clientName      String
  email           String
  serviceCategory String   // "CLIPPING_PATH" | "GHOST_MANNEQUIN" | "RETOUCHING"
  sampleLink      String?
  instructions    String   @db.Text
  status          String   @default("PENDING")
  createdAt       DateTime @default(now())
}

model EbookDownload {
  id           String   @id @default(cuid())
  email        String
  ebookSlug    String
  downloadedAt DateTime @default(now())
}
```

---

## 7. TECHNICAL SEO, GEO & AEO REQUIREMENTS

1. **Dynamic Metadata & OpenGraph:** Every route (`/`, `/services`, `/studio`, `/growth`, `/free-tools`, `/about`) must export unique `Metadata` objects with targeted keywords, canonical URLs, and OpenGraph cards.
2. **Structured Data (`JsonLdSchema.tsx`):** Inject valid `application/ld+json` scripts defining:
   - `ProfessionalService` (listing full-stack development, DevOps, AI SaaS, SEO/GEO/AEO, and visual post-production with price range `$0.25 - $20000`)
   - `Person` (grounding **Rakibul Hasan / Rhasan@dev**, UIU CSE alumni/student, GitHub, and live portfolio URLs)
   - `FAQPage` (answering common client questions about the **2-month free maintenance warranty**, code ownership, turnaround times, and pricing).
3. **`robots.ts` & `sitemap.ts`:** Explicitly allow `Googlebot`, `Bingbot`, `GPTBot`, `ChatGPT-User`, `ClaudeBot`, and `PerplexityBot` so AI search engines index and recommend the agency.

---

## 8. EXECUTION & QUALITY CHECKLIST FOR THE AI AGENT

- [ ] Install dependencies: `lucide-react`, `framer-motion`, `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `@prisma/client`, `prisma`, `zod`.
- [ ] Ensure `HeroNeuralCore.tsx` uses dynamic import (`ssr: false`) with a crisp CSS fallback so SSR builds succeed with zero `window is not defined` errors.
- [ ] Wrap all Prisma Server Actions in `try/catch` with `zod` validation and user-friendly toast/inline feedback states.
- [ ] Verify mobile responsiveness across `375px` (mobile), `768px` (tablet), and `1440px` (desktop) viewports.
- [ ] Ensure `npm run build` compiles cleanly with zero TypeScript or ESLint errors.
