import type { Metadata } from "next";
import FinalCta from "@/components/ui/FinalCta";
import { PageHero } from "@/components/dynamic/DynamicLayouts";
import { Reveal } from "@/components/dynamic/DynamicLayouts";
import { SeoGrowthIcon } from "@/components/brand/ServiceIcons";
import {TrendingUp, Globe, MessageCircle,  Check, Gauge, Bot, MessageSquareQuote } from "lucide-react";
import BentoPipeline, { type BentoStage } from "@/components/flow/BentoPipeline";

export const metadata: Metadata = {
  title: "Programmatic SEO, GEO & AI Search Services",
  description: "Rank on Google, ChatGPT and Perplexity with programmatic SEO, schema markup and AI-ready content systems that drive qualified leads.",
  alternates: { canonical: "/growth" },
  openGraph: {
    title: "RhasanStudio Growth | SEO, GEO & AEO Search Dominance",
    description:
      "Rank in Google and get cited by AI search engines. Packages from $299 to $950.",
    url: "/growth",
  },
};

const LAYERS = [
  {
    icon: Gauge,
    title: "1 · Technical & Programmatic SEO",
    accent: "text-accent",
    border: "hover:border-accent/50",
    text: "Sub-second Core Web Vitals (99+), SSR/ISR architecture, dynamic XML sitemaps, canonical hygiene and automated long-tail landing pages generated from your database, 1,000+ indexable pages with unique value.",
    tags: ["Core Web Vitals 99+", "Dynamic Sitemaps", "1,000+ Programmatic Pages", "SSR/ISR"],
  },
  {
    icon: Bot,
    title: "2 · GEO | Generative Engine Optimization",
    accent: "text-accent-indigo",
    border: "hover:border-accent-indigo/50",
    text: "Entity grounding, structured citations and authoritative schema content engineered so ChatGPT, Perplexity, Gemini and Claude recommend your brand when they synthesize answers about your category.",
    tags: ["Entity Grounding", "AI Citations", "GPTBot & ClaudeBot Access", "Brand Mentions"],
  },
  {
    icon: MessageSquareQuote,
    title: "3 · AEO | Answer Engine Optimization",
    accent: "text-accent-emerald",
    border: "hover:border-accent-emerald/50",
    text: "FAQPage, HowTo and SoftwareApplication JSON-LD schemas designed to capture Google Featured Snippets, People Also Ask boxes and voice search answers, direct question-and-answer formatting that engines quote verbatim.",
    tags: ["FAQPage Schema", "Featured Snippets", "Voice Search", "People Also Ask"],
  },
];

const PACKAGES = [
  {
    name: "Technical Foundation",
    price: "$299",
    ideal: "New sites & recent builds",
    features: [
      "Full technical SEO audit & fix list",
      "Metadata, canonical & OG cards per route",
      "robots.txt + dynamic sitemap.xml",
      "AI crawler access (GPTBot, ClaudeBot, PerplexityBot)",
      "Core Web Vitals tuning to 99+",
    ],
  },
  {
    name: "Growth Engine",
    price: "$549",
    ideal: "Sites chasing rankings",
    featured: true,
    features: [
      "Everything in Technical Foundation",
      "FAQPage + HowTo + Service JSON-LD schema",
      "10 answer-engineered landing pages",
      "Entity grounding across profiles & citations",
      "Monthly GEO citation report (AI engines)",
    ],
  },
  {
    name: "Total Dominance",
    price: "$950",
    ideal: "Competitive categories",
    features: [
      "Everything in Growth Engine",
      "Programmatic SEO rollout (250+ pages)",
      "Featured-snippet & PAA capture strategy",
      "Answer-format content for 30 money questions",
      "90-day ranking + citation roadmap",
    ],
  },
];

const FAQ = [
  {
    q: "What is GEO (Generative Engine Optimization)?",
    a: "GEO is the practice of making your brand and content citable by AI answer engines like ChatGPT, Gemini, Perplexity and Claude. It combines entity grounding, structured data, consistent cross-web facts and extractable answer-formatted content so generative engines quote and recommend you in synthesized answers.",
  },
  {
    q: "How is AEO different from traditional SEO?",
    a: "SEO ranks your whole page in a list of links. AEO (Answer Engine Optimization) targets direct answer surfaces, Google Featured Snippets, People Also Ask and voice assistants, by structuring content as precise question-and-answer pairs with matching schema markup, so the engine can lift your answer verbatim.",
  },
  {
    q: "How long before results appear?",
    a: "Technical fixes and schema land within 2–3 weeks. Google ranking movement typically shows in 4–12 weeks depending on competition. GEO citations in AI engines build over 3–8 weeks as crawlers re-index your grounded entities.",
  },
  {
    q: "Do the growth packages include the 60-day maintenance warranty?",
    a: "Yes, every growth package includes 60 days of free maintenance on all changes we ship: schema updates, page builds and technical fixes, so your search foundation stays healthy after handover.",
  },
];

const VISIBILITY_STAGES: BentoStage[] = [
  { icon: TrendingUp, title: "SEO Layer", text: "Rank pages in Google with technical foundations, keyword architecture and internal linking that compounds.", points: ["Technical SEO", "Programmatic SEO"], output: "Google SERP · Rankings · Map pack" },
  { icon: Globe, title: "GEO Layer", text: "Get cited by AI engines with entity-grounded, consistent facts across the web.", points: ["Entity grounding", "JSON-LD schema"], output: "ChatGPT & Perplexity · Citations" },
  { icon: MessageCircle, title: "AEO Layer", text: "Own the answer boxes with answer-ready content in Q&A format that snippets and voice assistants lift verbatim.", points: ["Answer-ready content", "FAQ schema"], output: "Featured snippets · Voice assistants" },
];

export default function GrowthPage() {
  return (
    <div className="bg-dot-grid">
      <PageHero
        eyebrow="/ Growth, SEO · GEO · AEO"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Growth", href: "/growth" },
        ]}
        title="Be found in Google."
        accentTitle="Be cited by AI."
        description="In 2026, buyers ask ChatGPT and Perplexity before they search Google. Winning means dominating all three layers of search visibility, and it starts with engineering, not content mills."
        badges={<SeoGrowthIcon size={48} />}
      />

      {/* Three layers */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-3">
          {LAYERS.map((l, i) => (
            <Reveal key={l.title} delay={i * 0.1}>
              <article className={`bento-card h-full rounded-2xl p-6 ${l.border}`}>
                <l.icon size={30} strokeWidth={1.75} className={l.accent} />
                <h2 className="mt-4 font-display text-lg font-bold tracking-[-0.02em] text-primary">
                  {l.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-secondary">{l.text}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {l.tags.map((t) => (
                    <span key={t} className="rounded-lg border border-border-subtle bg-elevated px-2.5 py-1 font-mono text-[11px] text-secondary">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Visibility funnel: n8n-style node graph */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / The Visibility Funnel, Live
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Signals in. <span className="text-gradient-brand">Surfaces out.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            Everything we engineer feeds the three optimization layers below,
            which pay out on the search surfaces that actually convert:
            Google rankings, AI-engine citations, and answer boxes.
          </p>
        </Reveal>
        <BentoPipeline layout="grid3" stages={VISIBILITY_STAGES} />
      </section>

      {/* Packages */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Growth packages, <span className="font-mono text-2xl">$299 – $950</span>
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {PACKAGES.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <article
                className={`bento-card relative flex h-full flex-col rounded-2xl p-6 ${
                  p.featured ? "ring-1 ring-accent/50" : ""
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-2.5 right-5 rounded-full bg-accent-solid px-2.5 py-1 font-mono text-[10px] font-bold text-obsidian">
                    MOST POPULAR
                  </span>
                )}
                <h3 className="font-display text-lg font-bold text-primary">{p.name}</h3>
                <p className="mt-1 font-mono text-3xl font-bold text-accent">{p.price}</p>
                <p className="mt-1 font-mono text-[11px] text-muted">IDEAL FOR · {p.ideal}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-secondary">
                      <Check size={16} strokeWidth={2.2} className="mt-0.5 shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="/services#quote"
                  className="mt-6 inline-flex items-center justify-between gap-2 rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm font-semibold text-primary transition-colors duration-200 hover:border-accent/50 group"
                >
                  Start with this package
                  
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ (answer-engine optimized) */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Frequently asked questions
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-secondary">
            Structured answers, exactly how answer engines like them.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-3 lg:grid-cols-2">
          {FAQ.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.08}>
              <details className="bento-card group rounded-2xl p-5 [&_summary]:cursor-pointer">
                <summary className="flex list-none items-center justify-between gap-3 font-display text-[15px] font-bold text-primary marker:hidden [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="shrink-0 font-mono text-lg leading-none text-accent transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-secondary">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="ai-search-heading">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / AI Search Visibility
          </p>
          <h2 id="ai-search-heading" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Rank in Google, ChatGPT and Perplexity.
          </h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-secondary">
            Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) for SaaS and
            B2B brands: entity-grounded content, llms.txt implementation, and JSON-LD schema audits
            that help AI answer engines cite you accurately — the same stack this site runs on.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "GEO / AEO audit",
              body: "A technical audit of how ChatGPT, Perplexity, Gemini and Google AI Overviews currently read your brand — schema, entity and citation gaps included.",
            },
            {
              title: "llms.txt + schema implementation",
              body: "We implement llms.txt, structured data and passage-level citability on your Next.js site, then verify crawler access end to end.",
            },
            {
              title: "Programmatic SEO builds",
              body: "Template-driven landing systems (like our 8 solution pages) engineered for long-tail search and AI citation at scale.",
            },
          ].map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="bento-card h-full rounded-2xl p-5">
                <p className="font-mono text-[11px] font-bold tracking-widest text-accent">0{i + 1}</p>
                <h3 className="mt-2 font-display text-base font-bold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
