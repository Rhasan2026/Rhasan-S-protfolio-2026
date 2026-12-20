"""Generate the 3 RhasanStudio lead-magnet e-books as PDFs (ReportLab)."""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph,
                                Spacer, PageBreak, NextPageTemplate)
from reportlab.lib.styles import ParagraphStyle
import os

OUT = "/home/z/my-project/rhasan-studio/public/ebooks"

pdfmetrics.registerFont(TTFont("Jakarta", "/tmp/fonts/pjs-400.ttf"))
pdfmetrics.registerFont(TTFont("Jakarta-Bold", "/tmp/fonts/pjs-700.ttf"))
pdfmetrics.registerFont(TTFont("Inter", "/tmp/fonts/inter-400.ttf"))
pdfmetrics.registerFont(TTFont("Mono", "/tmp/fonts/jbm-400.ttf"))

CYAN, INDIGO, EMERALD = HexColor("#06B6D4"), HexColor("#6366F1"), HexColor("#10B981")
BG, CARD, TXT, SEC = HexColor("#09090B"), HexColor("#111114"), HexColor("#FAFAFA"), HexColor("#A1A1AA")

S = {
    "h1": ParagraphStyle("h1", fontName="Jakarta-Bold", fontSize=26, leading=32,
                         textColor=TXT, spaceAfter=6*mm),
    "h2": ParagraphStyle("h2", fontName="Jakarta-Bold", fontSize=15, leading=20,
                         textColor=CYAN, spaceBefore=7*mm, spaceAfter=3*mm),
    "body": ParagraphStyle("body", fontName="Inter", fontSize=10.5, leading=16.5,
                           textColor=SEC, spaceAfter=3*mm),
    "lead": ParagraphStyle("lead", fontName="Inter", fontSize=11.5, leading=18,
                           textColor=TXT, spaceAfter=4*mm),
    "bullet": ParagraphStyle("bullet", fontName="Inter", fontSize=10.5, leading=16.5,
                             textColor=SEC, leftIndent=6*mm, bulletIndent=2*mm,
                             spaceAfter=2*mm, bulletFontName="Inter", bulletColor=CYAN),
    "mono": ParagraphStyle("mono", fontName="Mono", fontSize=9.5, leading=15,
                           textColor=HexColor("#67E8F9"), backColor=HexColor("#18181B"),
                           borderPadding=(3*mm, 3*mm, 3*mm), spaceAfter=4*mm,
                           leftIndent=2*mm, rightIndent=2*mm),
    "toc": ParagraphStyle("toc", fontName="Inter", fontSize=11, leading=20, textColor=SEC),
    "copy": ParagraphStyle("copy", fontName="Inter", fontSize=9, leading=13,
                           textColor=HexColor("#52525B"), alignment=1),
}

def cover(story, title, subtitle, accent):
    story.append(Spacer(1, 70*mm))
    story.append(Paragraph("RHASANSTUDIO", ParagraphStyle(
        "tag", fontName="Mono", fontSize=10, textColor=accent, spaceAfter=4*mm)))
    story.append(Paragraph(title, ParagraphStyle(
        "covh", fontName="Jakarta-Bold", fontSize=30, leading=36, textColor=TXT, spaceAfter=6*mm)))
    story.append(Paragraph(subtitle, S["lead"]))
    story.append(Spacer(1, 12*mm))
    story.append(Paragraph("by Rakibul Hasan (Rhasan@dev) — Senior Full-Stack Developer, "
                           "AI/RAG Systems Architect &amp; Studio Lead", S["copy"]))
    story.append(Paragraph("rbkhan00009@gmail.com · github.com/rbkhan007 · rhasan-dev-bd-com.vercel.app",
                           S["copy"]))
    story.append(PageBreak())

def body(story, chapters, accent):
    for i, (title, paras) in enumerate(chapters, 1):
        story.append(Paragraph(f"{i:02d} · {title}", S["h2"]))
        for kind, text in paras:
            story.append(Paragraph(text, S[kind] if kind in S else S["body"]))
        if i < len(chapters):
            story.append(Spacer(1, 2*mm))

def toc(story, chapters):
    story.append(Paragraph("Table of Contents", S["h1"]))
    story.append(Spacer(1, 4*mm))
    for i, (title, _) in enumerate(chapters, 1):
        story.append(Paragraph(f"{i:02d}&nbsp;&nbsp;{title}", S["toc"]))
    story.append(PageBreak())

def make(fname, title, subtitle, accent, chapters):
    path = os.path.join(OUT, fname)
    doc = BaseDocTemplate(path, pagesize=A4, title=title, author="Rakibul Hasan (Rhasan@dev)")
    def draw_bg(canv, doc_):
        canv.saveState(); canv.setFillColor(BG)
        canv.rect(0, 0, A4[0], A4[1], fill=1, stroke=0)
        canv.setFillColor(accent); canv.rect(0, 0, A4[0], 2.2, fill=1, stroke=0)
        canv.setFillColor(HexColor("#52525B")); canv.setFont("Mono", 8)
        canv.drawString(18*mm, 10*mm, "RHASANSTUDIO ENGINEERING E-BOOK — 2026 EDITION")
        canv.drawRightString(A4[0]-18*mm, 10*mm, f"PAGE {canv.getPageNumber()}")
        canv.restoreState()
    frame = Frame(18*mm, 18*mm, A4[0]-36*mm, A4[1]-36*mm, id="main")
    doc.addPageTemplates([PageTemplate(id="cover", frames=[frame], onPage=draw_bg),
                          PageTemplate(id="body", frames=[frame], onPage=draw_bg)])
    story = []
    cover(story, title, subtitle, accent)
    toc(story, chapters)
    body(story, chapters, accent)
    doc.build(story)
    print("built", fname, os.path.getsize(path), "bytes")

B = "body"; BUL = "bullet"; MONO = "mono"; LEAD = "lead"

chapters1 = [
    ("Why Full-Stack + RAG Is the 2026 Default Stack", [
        (BUL, "• Product teams no longer ship a UI and a database — they ship a retrieval pipeline, an LLM gateway, and an evaluation harness alongside the CRUD core."),
        (BUL, "• The winners standardize on one typed language boundary (TypeScript), one relational source of truth (PostgreSQL), and one vector index (pgvector) instead of gluing five SaaS tools."),
        (BUL, "• This playbook condenses the architecture used across 20+ production apps I shipped with Next.js, Prisma and Supabase — from $650 landing builds to $20,000 multi-tenant SaaS platforms."),
    ]),
    ("The Layered Reference Architecture", [
        (B, "A production RAG SaaS has five layers. Keep them strictly separated and every layer stays replaceable:"),
        (BUL, "• <b>Edge &amp; Discovery</b> — Cloudflare DNS/WAF, SSR/ISR rendering, JSON-LD + sitemaps for SEO/GEO/AEO."),
        (BUL, "• <b>Presentation</b> — Next.js App Router, React 19 Server Components, Framer Motion, optional Three.js scenes."),
        (BUL, "• <b>Orchestration</b> — API routes / Server Actions with zod validation; a multi-LLM gateway (OpenAI, DeepSeek, Gemini, Groq) behind one interface."),
        (BUL, "• <b>Retrieval</b> — chunking, embedding, pgvector HNSW hybrid search, reranking, citation grounding."),
        (BUL, "• <b>Persistence</b> — Prisma ORM, PostgreSQL, Row-Level Security, Redis rate limiting, S3 asset buckets."),
        (MONO, "client → Next.js RSC → Server Action (zod) → LLM Gateway → pgvector(HNSW) → Prisma → Postgres"),
    ]),
    ("Designing the pgvector Layer the Right Way", [
        (BUL, "• Store embeddings as <b>vector(1536)</b> (text-embedding-3-small) or 768 for open models; keep the column in the same table as the source text to avoid join amplification."),
        (BUL, "• Build a <b>hybrid index</b>: HNSW (m=16, ef_construction=64) for semantic search plus a GIN index on tsvector for keyword fallback. Fuse results with reciprocal rank fusion."),
        (BUL, "• Chunk at 512–1024 tokens with 10–15% overlap; attach stable metadata (doc_id, section, updated_at) so citations survive re-ingestion."),
        (BUL, "• Always rerank the top 25 candidates (cross-encoder or a stronger LLM call) before truncating context — retrieval recall is not answer quality."),
        (MONO, "CREATE INDEX ON chunks USING hnsw (embedding vector_cosine_ops) WITH (m = 16, ef_construction = 64);"),
    ]),
    ("The Multi-LLM Gateway Pattern", [
        (B, "Never couple your product to one provider. Route through a gateway table keyed by (task, model, cost, latency):"),
        (BUL, "• <b>Cheap classification</b> → DeepSeek or Groq (sub-100ms, fractions of a cent)."),
        (BUL, "• <b>Customer-facing synthesis</b> → GPT-class or Gemini with retrieval context."),
        (BUL, "• <b>Fallbacks</b> — automatic retry chain, exponential backoff, per-tenant rate limits in Redis."),
        (B, "In my proxy OllamoMUI I route 26+ models this way with persistent memory and usage analytics — the same pattern works for client SaaS builds."),
    ]),
    ("Prisma + Supabase Production Rules", [
        (BUL, "• One Prisma schema as the single source of truth; migrations in CI, never from your laptop."),
        (BUL, "• Row-Level Security policies for multi-tenancy — enforce tenant_id scoping in Postgres, not only in application code."),
        (BUL, "• Connection pooling through Supabase's pooler for serverless; direct connections only for migrations."),
        (BUL, "• Store API keys server-side only; the client sees nothing but Server Action results."),
    ]),
    ("Evaluation, Guardrails & Quality", [
        (BUL, "• Build a golden-question set (30–50 real user queries) and score every prompt/model change against it before shipping."),
        (BUL, "• Log every retrieval with doc-level citations; a claim without a citation is a bug."),
        (BUL, "• Add per-tenant spend caps and prompt-injection filters on all retrieved text."),
        (BUL, "• Instrument P95 gateway latency, retrieval recall@10, and answer groundedness — three numbers that predict customer satisfaction."),
    ]),
    ("Shipping &amp; the 60-Day Maintenance Mindset", [
        (B, "Launching is the midpoint, not the finish line. Every build I ship includes 2 months of free maintenance: uptime monitoring, dependency security patches, and minor fixes — because the first 60 days are when users actually stress your assumptions."),
        (BUL, "• GitHub Actions CI: typecheck, lint, build, migration dry-run, preview deploy per PR."),
        (BUL, "• Staging environment with seeded data; production deploys only from main."),
        (BUL, "• Daily encrypted backups + a tested restore path — an untested backup is a rumor."),
    ]),
    ("Your 30-Day Implementation Roadmap", [
        (BUL, "• <b>Week 1</b> — Prisma schema, auth, RLS policies, deployment skeleton on Vercel."),
        (BUL, "• <b>Week 2</b> — ingestion pipeline, chunking, embeddings, hybrid pgvector search."),
        (BUL, "• <b>Week 3</b> — LLM gateway, streaming answers, citations, evaluation harness."),
        (BUL, "• <b>Week 4</b> — billing (Stripe), admin dashboard, load tests, SEO/GEO metadata, launch."),
        (B, "Need this built for you? RhasanStudio delivers AI, RAG &amp; Lead-Gen SaaS platforms from $5,500 — with a 60-day free maintenance warranty. Reach out: rbkhan00009@gmail.com"),
    ]),
]

chapters2 = [
    ("The Three-Layer Search Universe of 2026", [
        (BUL, "• <b>SEO</b> (Search Engine Optimization) — ranking in Google's classic index: technical health, speed, authority."),
        (BUL, "• <b>GEO</b> (Generative Engine Optimization) — being <b>cited</b> by ChatGPT, Gemini, Perplexity and Claude when they synthesize answers."),
        (BUL, "• <b>AEO</b> (Answer Engine Optimization) — owning featured snippets, voice answers, and schema-driven answer surfaces."),
        (B, "Google still sends the largest raw volume, but AI answers now shape buying decisions upstream. A 2026 search strategy that ignores GEO is a leaking funnel."),
    ]),
    ("Technical SEO Foundations (Score 99+)", [
        (BUL, "• Sub-second Core Web Vitals: SSR/ISR instead of heavy client bundles, image optimization at the edge, font subsetting via next/font."),
        (BUL, "• Dynamic XML sitemaps generated from your database — every new programmatic page is discovered the same day."),
        (BUL, "• Clean canonical URLs, unique metadata and OpenGraph cards on every route; no duplicate-content ambiguity."),
        (BUL, "• Explicit robots rules that allow Googlebot, Bingbot, GPTBot, ChatGPT-User, ClaudeBot and PerplexityBot — AI crawlers are the new discovery channel."),
    ]),
    ("GEO: How AI Engines Decide to Cite You", [
        (B, "Generative engines retrieve passages, not domains. They cite sources that are:"),
        (BUL, "• <b>Entity-grounded</b> — your brand, founder, and service names are consistently defined in structured data (Organization, Person, ProfessionalService schema)."),
        (BUL, "• <b>Extractable</b> — content is written in direct question-and-answer form that a model can quote without rewriting."),
        (BUL, "• <b>Corroborated</b> — the same facts (pricing, warranty, location) appear identically on your site, GitHub, and public profiles. Consistency is citation fuel."),
        (BUL, "• <b>Technically reachable</b> — semantic HTML, headings, tables and lists instead of JS-only content."),
    ]),
    ("AEO: Winning Snippets &amp; Voice", [
        (BUL, "• Target question keywords with a 40–60 word direct answer in the first paragraph under an H2 that matches the question."),
        (BUL, "• Mark up FAQPage, HowTo, and SoftwareApplication JSON-LD — validated, not just present."),
        (BUL, "• Tables for comparisons, numbered lists for processes: these are the formats snippets are cut from."),
        (BUL, "• One page = one question. Thin multi-question pages dilute relevance."),
    ]),
    ("Programmatic SEO at Scale", [
        (BUL, "• Generate 1,000+ long-tail landing pages from structured data (e.g., 'clipping path service in [city]', '[tool] vs [tool]') with unique intros and localized proof."),
        (BUL, "• Keep a shared quality bar: template pages with zero unique value get deindexed — add local data, pricing tables, and FAQs per page."),
        (BUL, "• Wire every programmatic page into the dynamic sitemap and internal-link mesh so authority flows to money pages."),
    ]),
    ("Measurement: What to Track in 2026", [
        (BUL, "• Classic: organic sessions, conversion by landing page, Core Web Vitals field data."),
        (BUL, "• GEO: referral traffic from chat.openai.com, perplexity.ai, gemini; branded search growth; citation presence in manual AI queries for your 'money prompts'."),
        (BUL, "• AEO: featured-snippet ownership rate, impressions-to-click gap (high impressions + low clicks = snippet stolen)."),
    ]),
    ("The 90-Day Dominance Plan", [
        (BUL, "• <b>Days 1–15</b> — technical audit, schema deployment, robots/sitemap fixes, metadata per route."),
        (BUL, "• <b>Days 16–45</b> — answer-formatted content for the 30 highest-intent questions; entity grounding across profiles."),
        (BUL, "• <b>Days 46–75</b> — programmatic page rollout with quality gates."),
        (BUL, "• <b>Days 76–90</b> — GEO citation checks, snippet defense, internal-link reinforcement."),
        (B, "RhasanStudio ships SEO/GEO/AEO packages from $299 — every build includes the schema layer and crawler access by default. rbkhan00009@gmail.com"),
    ]),
]

chapters3 = [
    ("Why Rust + Next.js Belong in One Stack", [
        (BUL, "• Next.js gives you the fastest path to a great UI and SEO; Rust gives you sub-5ms, memory-safe computation. Use each for what it is best at."),
        (BUL, "• The seam is the API boundary: a typed Rust service (Axum) behind Next.js route handlers, with generated TypeScript clients so the boundary never drifts."),
        (BUL, "• When computation is small, skip the service entirely — compile the hot path to WebAssembly and call it from the browser at native speed."),
    ]),
    ("The Axum + Tokio Service Blueprint", [
        (BUL, "• Axum handlers with serde-typed request/response structs; tokio for async I/O; a bounded connection pool shared via Arc."),
        (BUL, "• Observability from day one: tracing spans per request, structured JSON logs, a /health endpoint Kubernetes can probe."),
        (BUL, "• Load-test before you believe your latency numbers: wrk or k6 with realistic payloads, not 'hello world' benchmarks."),
        (MONO, "[dependencies]\naxum = \"0.8\"\ntokio = { version = \"1\", features = [\"full\"] }\nserde = { version = \"1\", features = [\"derive\"] }"),
    ]),
    ("REA: Real-Time Event &amp; Recommendation Agents", [
        (B, "REA (Real-Time Enterprise Architecture) is the pattern I use for sub-5ms streaming systems:"),
        (BUL, "• An <b>event bus</b> (WebSocket fan-out) where every state change is an immutable event."),
        (BUL, "• <b>Recommendation agents</b> — small Tokio tasks that consume the event stream and maintain live per-user signals (viewed, carted, purchased) with zero batch windows."),
        (BUL, "• Backpressure by design: bounded channels; slow consumers get sampled summaries, not dropped events."),
        (B, "Result: recommendation latency stays under 5ms even under high concurrency, because inference reads pre-computed in-memory state instead of hitting the database."),
    ]),
    ("WebAssembly: Rust in the Browser", [
        (BUL, "• Image processing, diffing, cryptography, physics — compile the hot loop with wasm-pack and ship it as a drop-in JS module."),
        (BUL, "• Keep the wasm boundary coarse-grained: one call that processes a whole buffer beats ten thousand small calls across the bridge."),
        (BUL, "• Real example: client-side image optimization (WebP/AVIF conversion) runs entirely in the browser at zero server cost — the exact engine behind RhasanStudio's free optimizer tool."),
    ]),
    ("Three.js: 60fps With a Lighthouse Budget", [
        (BUL, "• Cap device pixel ratio at dpr={[1,2]}; render below 1 is faster than post-processing fixes."),
        (BUL, "• Wrap the canvas in Suspense with a CSS fallback; dynamic-import with ssr:false so SSR never touches WebGL."),
        (BUL, "• Limit particles (hundreds, not millions), reuse geometries/materials, and pause the render loop when the canvas is off-screen or the tab is hidden."),
        (BUL, "• Mobile: auto-rotate instead of pointer tracking; cut DPR and mesh detail. The 3D scene is an accent, not the product."),
    ]),
    ("Putting It Together: A Reference Deployment", [
        (MONO, "Browser (Next.js 16 + React 19 + Three.js)\n  │ REST / WebSocket\n  ├─ Rust core (Axum/Tokio): REA events, recommendations, WASM workers\n  ├─ Next.js API routes: auth, billing, CRUD (Prisma → PostgreSQL)\n  └─ Redis: rate limits, sessions, hot caches"),
        (BUL, "• One Docker Compose file for local parity; the same images ship to production."),
        (BUL, "• GitHub Actions: cargo test + next build + integration suite on every PR; preview environments per branch."),
        (BUL, "• SLA: sub-5ms p95 on hot endpoints, zero-downtime deploys, daily encrypted backups."),
    ]),
    ("When NOT to Use Rust (Honest Engineering)", [
        (BUL, "• CRUD, auth, admin panels — Next.js + Prisma alone is faster to ship and plenty fast at runtime. Rust here is resume-driven development."),
        (BUL, "• If your endpoint responds in 40ms and nobody complains, the 35ms you would save with Rust is worth nothing. Measure first."),
        (BUL, "• Rust earns its cost on: high concurrency per core, hard latency floors, CPU-bound transforms, and long-running correctness-critical workers."),
    ]),
    ("Partner With RhasanStudio", [
        (B, "From $650 landing pages to $20,000 enterprise Rust + full-stack ecosystems — every tier ships with the 60-day free maintenance warranty."),
        (BUL, "• Rust + REA real-time engines (Axum/Tokio, sub-5ms)"),
        (BUL, "• Next.js 16 full-stack platforms with Prisma + Supabase PostgreSQL"),
        (BUL, "• Three.js interactive experiences that keep Lighthouse at 99+"),
        (B, "Let's engineer it: rbkhan00009@gmail.com · +880 1774-471120 · github.com/rbkhan007"),
    ]),
]

make("fullstack-rag-saas-playbook.pdf", "The 2026 Full-Stack + RAG SaaS<br/>Architecture Playbook",
     "Next.js 16 · Prisma ORM · Supabase PostgreSQL · pgvector · Multi-LLM Gateways — the production blueprint behind 20+ shipped applications.", CYAN, chapters1)
make("seo-geo-aeo-dominance.pdf", "SEO, GEO &amp; AEO Dominance",
     "Ranking in Google and the AI search engines: technical SEO, Generative Engine Optimization, and Answer Engine Optimization in one operating manual.", EMERALD, chapters2)
make("rust-threejs-web-engineering.pdf", "High-Performance Web Engineering",
     "Pairing Rust &amp; Three.js with Next.js: sub-5ms APIs, REA real-time engines, WebAssembly workers, and 60fps WebGL on a Lighthouse budget.", INDIGO, chapters3)
print("All e-books generated.")
