export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readMinutes: number;
  author: string;
  tags: string[];
  content: { heading?: string; body?: string; bullets?: string[] }[];
  faqs?: { q: string; a: string }[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "nextjs-16-production-saas-architecture-2026",
    title: "Next.js 16 Production SaaS Architecture: The 2026 Blueprint",
    description:
      "A practical architecture blueprint for shipping production-grade SaaS with Next.js 16, React 19, Prisma, Supabase, Stripe and RBAC — fixed prices, 60-day maintenance.",
    date: "2026-04-18",
    readMinutes: 9,
    author: "RhasanStudio",
    tags: ["Next.js", "SaaS", "Architecture", "Prisma", "Stripe"],
    content: [
      { body: "Shipping a SaaS demo is easy. Shipping a SaaS that survives real users, real billing edge cases, and real traffic is a different discipline. This guide lays out the production architecture we use on every Next.js 16 build — the same stack that runs on this studio site: Next.js 16 with React Server Components, Prisma ORM over PostgreSQL, Stripe for money, and a fixed-price engagement model with a 60-day maintenance window." },
      { heading: "App Router + React Server Components first", body: "The App Router is not a folder convention, it is a rendering contract. Route segments decide where work happens: the server does the fetching, the database, and the auth check, and only the interactive islands ship as client components. On this site that means the hero, the pipeline diagram, and the pricing tables are all server-rendered HTML, while the before/after slider and the estimator are the only client components on the page." },
      { body: "The payoff is measurable: fewer bytes on the wire, first contentful paint that stays under one second on mid-tier mobile, and a page that Google can read without executing JavaScript. Two rules we enforce in code review — no `use client` at the top level of a layout, and no data fetching inside a client component. If a component needs state, it renders server data as props." },
      { heading: "Prisma + Supabase PostgreSQL", body: "Prisma gives us a typed schema in version control and a generated client that catches drift at compile time. Migrations live next to the schema, so a broken migration is a reviewable diff instead of a surprise in production. PostgreSQL gives us transactional integrity, real foreign keys, and row-level security when we need multi-tenant isolation." },
      { body: "Locally we point the same schema at SQLite so a new contributor can run `npm run db:migrate` and be productive in minutes without a database service. In production the identical migrations run against PostgreSQL. That single schema is why the local QA loop and the production environment never disagree about column types or nullability." },
      { bullets: [
        "Schema-first models with explicit relations — no implicit joins, no ambiguous foreign keys.",
        "Migrations committed to git, reviewed like code, applied through one command.",
        "Connection pooling handled by the host, so serverless cold starts stay short.",
        "Seed scripts for demo data and for resetting a local environment after a test run.",
      ] },
      { heading: "Stripe metered billing with webhooks", body: "Money is the one thing you cannot get wrong, so the client never tells the server what to charge. The browser creates a Checkout session or a Payment Intent, and the server confirms the amount against the customer's subscription tier. Subscription state lives in our own database, mirroring Stripe's events rather than trusting the dashboard as the source of truth." },
      { body: "Every webhook handler is idempotent. Stripe delivers the same event more than once when a network hop fails, so we key processed events by the event ID and refuse duplicates. Missing signatures, stale timestamps, and out-of-order events all land in a dead-letter path instead of silently corrupting a plan." },
      { bullets: [
        "Signature verification on every request, before any database write.",
        "Idempotency keys derived from the Stripe event ID.",
        "Subscription status derived from webhooks, not from the client.",
        "A billing portal for self-serve upgrades and cancellations.",
        "Webhook failures retried and monitored, with an alert after three consecutive failures.",
      ] },
      { heading: "RBAC from day one", body: "Access control is data, not code. A user carries roles, a project carries an owner, and every server action checks both before it touches a row. Adding a new tier later is a schema and seed change — it does not require redeploying the application." },
      { body: "Authorization happens at the data boundary, not the UI boundary. Hiding a button is a convenience; a server-side check is the security control. The same rule applies to file uploads and to the image-generation endpoint: the request is validated with Zod at the edge, then re-checked against the caller's permissions before any external API call." },
      { heading: "CI/CD + observability", body: "GitHub Actions runs typecheck, tests, and a production build on every pull request. The build is the gate — if it fails, nothing merges. Deployments run Docker images behind Cloudflare's edge, with a WAF in front and uptime checks on the critical paths." },
      { body: "Observability is structured logs with request IDs, so a single bad checkout can be traced end to end. Errors are captured with enough context to reproduce them and nothing sensitive in the payload. The 60-day maintenance window exists because real users find the long tail: expired sessions, orphaned uploads, and the occasional webhook that never arrives. The first hour of a launch is always manual; the following 60 days are where the product becomes reliable." },
    ],
    faqs: [
      { q: "How much does a production SaaS cost?", a: "Fixed prices from $1,800 to $20,000 depending on scope, with a 60-day free maintenance warranty included." },
      { q: "How long to ship?", a: "Most production SaaS builds ship in 4–6 weeks including testing and deployment." },
    ],
  },
  {
    slug: "image-post-production-at-scale-0-25-per-image",
    title: "$0.25/Image Post-Production at Scale: How We Do It",
    description:
      "A look inside a high-volume retouching pipeline: clipping paths, ghost mannequin, jewelry masking, color correction — $0.25/image with 24h turnaround.",
    date: "2026-04-12",
    readMinutes: 7,
    author: "RhasanStudio",
    tags: ["Post-Production", "E-commerce", "Retouching", "Workflow"],
    content: [
      { body: "E-commerce catalogs need hundreds of clean product images. Manual Photoshop per image doesn't scale — a mid-size retailer with 4,000 SKUs at three angles each is over twelve thousand retouches before launch. The pipeline below is what delivers $0.25 per image at volume with a 24-hour turnaround: a fixed workflow, a QA gate, and price points that hold up because the labor is automated where automation is safe and done by hand where it is not." },
      { heading: "Clipping paths on white", body: "A clean product photo starts with the edge, and the edge is a hand-drawn path, not a magic-wand shortcut. The wand leaks into the background on curly fabric, fine knit, and anything with a soft shadow; the path follows the actual silhouette. White or transparent backgrounds are chosen per marketplace, because Amazon, Shopify, and a brand's own store all reject slightly different values." },
      { body: "The practical rule is a single source path per SKU, exported in the formats the marketplace requires, then reused across every angle and size. That consistency is what makes a catalog look like one brand instead of one hundred one-off edits." },
      { bullets: [
        "Hand-drawn vector paths for silhouettes with hair, fringe, or soft edges.",
        "Pure white background matched to the marketplace's reference value, not a screen estimate.",
        "Anti-aliased edges at the final export size — a path that looks clean at 2,000px can show a halo at 400px.",
        "No background spill on reflective surfaces: glass, metal, and glossy plastic get a separate pass.",
      ] },
      { heading: "Ghost mannequin / invisible mannequin", body: "Apparel shots that need to show fit without showing a body are retouched to an invisible mannequin. The work is not deleting the mannequin; it is reconstructing the fabric surface so the garment hangs with realistic weight, seam tension, and drape. Neck joints, sleeve openings, and the shoulder line are the usual failure points." },
      { body: "A clean ghost mannequin reads as a garment on a form: the collar sits naturally, the sleeve falls with correct volume, and the hem is neither pinned nor collapsed. When it is done badly the eye catches it immediately — the neck looks punched out, or the sleeve appears glued to the frame." },
      { bullets: [
        "Neck and armhole joints rebuilt with a matching fabric texture, not a blurred patch.",
        "Sleeve and shoulder volume preserved so the fit reads correctly.",
        "Consistent shadow and contact under the hem so the garment sits on an implied surface.",
        "Full-view and detail crops generated from the same source so a listing never contradicts itself.",
      ] },
      { heading: "Jewelry masking", body: "Jewelry is the hardest category to automate and the one where a mistake is expensive. Diamonds, fine chains, and complex reflections need precision alpha masking that follows every facet and every specular highlight. A chain with a hundred links cannot be thresholded; it has to be traced." },
      { body: "We mask at the resolution the final asset needs, then upscale the result rather than downscale a larger mask — shrinking a mask softens the finest edges and loses the sparkle. Metal reflects its surroundings, so a cutout that is perfect against a white background can look pasted onto a warm-toned marketplace thumbnail." },
      { bullets: [
        "Manual tracing for chains, settings, and anything with sub-millisecond detail.",
        "Alpha matte rather than a hard binary cut for semi-transparent stones.",
        "Background-matched color for listings photographed on warm or graded surfaces.",
        "Edge cleanup at export size so highlights stay crisp at thumbnail scale.",
      ] },
      { heading: "Color correction & shadow", body: "The final pass makes a catalog look like one brand. Multi-layer color balance aligns white balance across shots taken on different days and under different lights, dust and sensor spots are cleaned, and a custom drop shadow is added where the marketplace requires a floating product." },
      { body: "Shadows are the tell. A generic drop shadow stamped onto every image is visible the moment two products sit side by side. Each shadow is built from the actual silhouette and the actual light direction of that shot, so the catalog stays coherent across a grid." },
      { bullets: [
        "White balance matched to a reference neutral per product family.",
        "Dust and scratch cleanup before sharpening, never after.",
        "Per-item shadow direction matched to the shoot, not a global preset.",
        "Export at the marketplace's exact pixel dimensions to avoid re-compression.",
      ] },
      { body: "At volume the pipeline is queue-driven: a sheet or API upload assigns images to a category, the automated pre-step handles the routine work, and a human reviews only the samples that the category flags as risky. QA samples every batch, rejects any item that breaks the silhouette or color rules, and the price stays at $0.25 per image because the routine steps are machine-paced." },
    ],
  },
  {
    slug: "seo-geo-aeo-for-saas-2026",
    title: "SEO, GEO & AEO for SaaS in 2026: What Actually Ranks",
    description:
      "How to combine traditional SEO, Generative Engine Optimization and Answer Engine Optimization to win both Google and AI answer engines.",
    date: "2026-04-05",
    readMinutes: 8,
    author: "RhasanStudio",
    tags: ["SEO", "GEO", "AEO", "SaaS", "Marketing"],
    content: [
      { body: "Ranking in 2026 means ranking in two places: Google's results and AI answer engines (ChatGPT, Perplexity, Gemini, and the search surfaces inside them). Each needs different signals. A page can be well-optimized for a crawler and still be invisible to a model that reads a summary of the first paragraph, and a page can be a perfect AI citation and still lose on a thin, slow, duplicate-leaning site. This post covers what we actually do on this studio site — the stack is Next.js 16 with server-rendered pages, explicit JSON-LD on every route, and eight programmatic solution pages generated from one data catalog." },
      { heading: "Traditional SEO still matters", body: "None of the new playbooks replace the basics, they add to them. Fast pages, clean metadata, real internal linking, a sitemap that matches the routes, and stable URLs do the heavy lifting. Most sites still fail on the basics because they are treated as a launch task instead of a maintenance one." },
      { body: "Three things we enforce on every route: the title and description are generated per page rather than inherited from a global, the canonical points at the same URL the page is served from, and the sitemap is generated from the same data that builds the pages — not hand-maintained. When the sitemap and the routes drift, the first thing an AI crawler or a crawler that respects the sitemap does is quietly deprioritize the site." },
      { bullets: [
        "Per-page title and description, never a global fallback.",
        "Self-referencing canonicals on every page, including blog posts.",
        "A sitemap generated from the route and post data, with real last-modified dates.",
        "Descriptive internal anchors — how we price a catalog beats click here.",
        "Server-rendered content so the HTML is readable without JavaScript.",
      ] },
      { heading: "GEO: Generative Engine Optimization", body: "Generative Engine Optimization is about being the source an AI answer cites. That is a content problem more than a markup problem. Models summarize what they can attribute: clear entities, specific claims, named sources, and structure that makes the main point findable in the first screen." },
      { body: "On this site the proof is structural rather than aspirational. The studio pages describe real services with real prices — $0.25 per image for clipping, $0.50 for color correction, $0.85 for ghost mannequin, $1.50 for jewelry masking — and name the technologies behind them: Prisma, PostgreSQL, Stripe, Three.js, FastAPI. An answer engine can quote those specifics. Vague claims like cutting-edge solutions cannot be quoted by anyone." },
      { bullets: [
        "Named entities: the company, the technologies, the geography — stated explicitly.",
        "Specific numbers over adjectives: prices, turnaround times, team sizes.",
        "One clear claim per section, so a summary does not blend two ideas.",
        "Visible sources and method, so a citation is checkable.",
        "Consistent naming across the site so the same entity resolves everywhere.",
      ] },
      { heading: "AEO: Answer Engine Optimization", body: "Answer Engine Optimization is the narrower skill: structure a page so a direct question gets a direct answer. That means question-shaped headings, short answers immediately under them, and FAQ markup that matches the visible text. If the answer appears only after a scroll or inside an accordion, a model that reads the rendered text will skip it." },
      { body: "We write FAQs for the questions a buyer actually asks at that stage — cost, timeline, what is included, what happens after launch — and we keep the answers factual and short. Each FAQ entry is also emitted as schema, but the schema is a bonus; the visible text is the requirement." },
      { bullets: [
        "Question-shaped H2s that mirror how users phrase the query.",
        "A direct answer in the first sentence, supporting detail after.",
        "FAQ content visible on the page, not hidden behind interaction.",
        "Matching FAQ schema, used as a supplement rather than a substitute.",
        "No keyword-stuffed headings that answer a query nobody asks.",
      ] },
      { heading: "Programmatic SEO at scale", body: "Long-tail demand does not fit in a handful of hand-written pages. This site ships eight solution pages generated from a data catalog — Next.js development, Rust API services, RAG pipelines, AI SaaS, Three.js experiences, e-commerce image retouching, technical SEO audits, and GEO/AEO work. Each is built from the same template with unique metadata, unique body content, and its own JSON-LD, so the pages are distinct rather than spun variations of one paragraph." },
      { body: "The rule that keeps programmatic pages from becoming AI slop: every page must carry something only that page could say — a specific service scope, a price band, a case-study pattern, or a technical constraint. A template page that could apply to any company gets suppressed by both search engines and answer engines. A page that describes one studio's actual delivery model earns its place." },
      { bullets: [
        "A data catalog as the single source for titles, descriptions, and FAQs.",
        "Unique metadata and structured data per page, generated from that data.",
        "A substantive, non-substitutable section per page — scope, price, or proof.",
        "Crawl-safe routes with clean slugs and no duplicate-parameter variants.",
        "Internal links from the homepage and service pages to every solution page.",
      ] },
    ],
    faqs: [
      { q: "Do programmatic pages risk being seen as duplicate content?", a: "Only if they are variations of the same text. Each page here carries a distinct scope, price band, or technical constraint from the data catalog, so the content is not interchangeable." },
    ],
  },
];

export function getPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}