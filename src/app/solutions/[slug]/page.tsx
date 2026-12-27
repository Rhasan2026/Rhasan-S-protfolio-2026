import type { Metadata } from "next";
import FinalCta from "@/components/ui/FinalCta";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Check, ShieldCheck } from "lucide-react";
import { SOLUTIONS, getSolution } from "@/lib/solutions";
import { SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { Reveal, WordReveal } from "@/components/dynamic/DynamicLayouts";

const SITE = SITE_URL;

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return {
    title: solution.title,
    description: solution.description,
    keywords: [solution.keyword, ...solution.services, "RhasanStudio"],
    alternates: { canonical: `/solutions/${solution.slug}` },
    openGraph: {
      title: solution.title,
      description: solution.description,
      url: `/solutions/${solution.slug}`,
    },
  };
}

function SolutionJsonLd({
  slug,
  solution,
}: {
  slug: string;
  solution: (typeof SOLUTIONS)[number];
}) {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.keyword.charAt(0).toUpperCase() + solution.keyword.slice(1),
    description: solution.description,
    url: `${SITE}/solutions/${slug}`,
    provider: {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#organization`,
      name: "RhasanStudio",
      url: SITE,
    },
    areaServed: "Worldwide",
    serviceType: solution.keyword,
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: solution.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <JsonLd data={service} />
      <JsonLd data={faq} />
    </>
  );
}

async function SolutionContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const others = SOLUTIONS.filter((s) => s.slug !== slug).slice(0, 4);

  return (
    <div className="bg-dot-grid">
      <SolutionJsonLd slug={slug} solution={solution} />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
            { name: solution.keyword, href: `/solutions/${solution.slug}` },
          ]}
          className="mb-5"
        />
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
          / Solutions · {solution.keyword}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] text-primary sm:text-5xl">
          <WordReveal text={solution.h1} />
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-secondary">
          {solution.intro}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href={solution.primaryCta.href}
            className="group inline-flex items-center gap-2 rounded-xl bg-accent-solid px-5 py-3 text-sm font-semibold text-obsidian transition-all duration-200 hover:bg-cyan-400 hover:shadow-[0_0_28px_-6px_rgba(6,182,212,0.65)]"
          >
            {solution.primaryCta.label}
            
          </Link>
          <span className="inline-flex items-center gap-2 rounded-xl border border-accent-emerald/25 bg-accent-emerald/10 px-4 py-3 text-sm font-semibold text-accent-emerald">
            <ShieldCheck size={15} strokeWidth={2} />
            60-Day Free Maintenance
          </span>
        </div>

        {/* Stack tags */}
        <div className="mt-6 flex flex-wrap gap-2">
          {solution.services.map((t) => (
            <span
              key={t}
              className="rounded-lg border border-border-subtle bg-elevated px-2.5 py-1 font-mono text-[11px] text-secondary"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Body sections */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-3">
          {solution.sections.map((sec, i) => (
            <Reveal key={sec.heading} delay={i * 0.09} y={20} blur={8}>
              <article className="bento-card h-full rounded-2xl p-6">
                <h2 className="font-display text-[17px] font-bold leading-snug tracking-[-0.02em] text-primary">
                  {sec.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-secondary">{sec.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ: matches the FAQPage JSON-LD above (AEO) */}
      <section className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
          / Answers
        </p>
        <h2 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.02em] text-primary">
          Frequently asked, plainly answered.
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {solution.faqs.map((f) => (
            <div key={f.q} className="bento-card rounded-2xl p-5">
              <h3 className="flex items-start gap-2 text-[14px] font-semibold leading-snug text-primary">
                <Check size={15} strokeWidth={2.4} className="mt-0.5 shrink-0 text-accent" />
                {f.q}
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-secondary">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Remote delivery: international buyers */}
      <section className="mx-auto max-w-6xl px-4 pb-4 sm:px-6" aria-labelledby="remote-delivery-heading">
        <div className="bento-card rounded-2xl p-6">
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Remote Delivery
          </p>
          <h2 id="remote-delivery-heading" className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em] text-primary">
            Direct architect access, from Bangladesh to your timezone.
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-secondary">
            We deliver remotely for founders and teams in the United States, Canada, the United
            Kingdom and Europe, Australia, and the GCC (UAE and Saudi Arabia): fixed USD pricing,
            async daily updates plus scheduled calls in your hours, 100% code ownership, and a
            60-day free maintenance warranty — no agency middlemen, no junior handoffs.
          </p>
        </div>
      </section>

      {/* Internal links: programmatic SEO mesh */}
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-8 sm:px-6">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
          Explore more solutions
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/solutions/${o.slug}`}
              className="rounded-xl border border-border-subtle bg-card px-4 py-2.5 text-[13px] font-medium text-secondary transition-colors hover:border-accent/50 hover:text-accent"
            >
              {o.keyword}
            </Link>
          ))}
        </div>
      </section>
      <FinalCta />
    </div>
  );
}

/**
 * Route shell: the URL data (params) is consumed inside a Suspense
 * boundary so Next.js can flush the shell instantly during navigation
 * (Next 16 instant-navigation requirement; the content itself is still
 * fully prerendered per generateStaticParams).
 */
export default function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense>
      <SolutionContent params={params} />
    </Suspense>
  );
}
