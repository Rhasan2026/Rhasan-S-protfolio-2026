import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Reveal } from "@/components/dynamic/DynamicLayouts";
import FinalCta from "@/components/ui/FinalCta";
import KnowledgeGraph from "@/components/work/KnowledgeGraph";
import HrmDashboard from "@/components/work/HrmDashboard";
import CrmDashboard from "@/components/work/CrmDashboard";
import LeadGenDashboard from "@/components/work/LeadGenDashboard";

export const metadata: Metadata = {
  title: "Work & Product Demos | HRM, CRM & B2B Lead Generation",
  description:
    "Interactive HRM, CRM and B2B lead generation demos by Rakibul Hasan (Rhasan@dev), Senior Full-Stack Developer in Dinajpur, Bangladesh. Charts, pipelines and AI summaries you can click, drag and filter.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "RhasanStudio Work | Interactive HRM, CRM & Lead-Gen Demos",
    description:
      "Senior Full-Stack Developer, AI/RAG Systems Architect and Studio Lead. Interactive dashboards you can actually use, not slideware.",
    url: "/work",
  },
};

function DemoChip() {
  return (
    <span className="rounded-full border border-accent/50 bg-card px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-accent uppercase shadow-sm">
      Demo data
    </span>
  );
}

function SectionHeader({
  eyebrow,
  title,
  headingId,
  children,
}: {
  eyebrow: string;
  title: string;
  headingId: string;
  children?: React.ReactNode;
}) {
  return (
    <Reveal>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] font-bold tracking-widest text-accent uppercase">{eyebrow}</p>
        <DemoChip />
      </div>
      <h2 id={headingId} className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">{title}</h2>
      {children && <div className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">{children}</div>}
    </Reveal>
  );
}

/**
 * Work & product demos: interactive HRM, CRM and B2B lead-generation
 * interfaces with charts, filters and drag-and-drop, built on the same
 * Next.js/Prisma/Supabase stack as production. All records are sample
 * demo data, labelled on every panel.
 */
export default function WorkPage() {
  return (
    <div className="bg-dot-grid">
      <PageHero
        eyebrow="/ Work & Product Demos"
        badges={
          <>
            <span className="flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3.5 py-2 font-mono text-[12px] text-accent">
              NEXT.JS 16 + REACT 19
            </span>
            <span className="flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3.5 py-2 font-mono text-[12px] text-accent">
              PRISMA + SUPABASE POSTGRES
            </span>
            <span className="flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3.5 py-2 font-mono text-[12px] text-accent">
              CLOUDFLARE WORKERS
            </span>
          </>
        }
        title="Interfaces clients can reach,"
        accentTitle="not slideware."
        description={
          <>
            I&apos;m Rakibul Hasan (Rhasan@dev), Senior Full-Stack Developer, AI/RAG
            Systems Architect and Studio Lead. Below are interactive HRM, CRM and
            B2B lead-generation dashboards: switch chart tabs, filter the
            directory, drag deals between stages, and click a lead to see its
            AI summary. Panels use sample demo data.
          </>
        }
      />

      <nav aria-label="Demo sections" className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-4 pb-2 font-mono text-[11px] font-bold tracking-widest text-secondary uppercase sm:px-6">
        <a href="#graph" className="transition-colors hover:text-accent">Knowledge Graph</a>
        <a href="#hrm" className="transition-colors hover:text-accent">HRM</a>
        <a href="#crm" className="transition-colors hover:text-accent">CRM</a>
        <a href="#leads" className="transition-colors hover:text-accent">Lead Generation</a>
      </nav>

      <section id="graph" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-16 sm:px-6" aria-labelledby="graph-heading">
        <SectionHeader eyebrow="01 // Knowledge Graph" headingId="graph-heading" title="Every discipline, one graph.">
          <p>
            Frontend, backend, database &amp; AI, and DevOps &amp; search, mapped
            to the concrete stack behind every engagement. Select a discipline
            to inspect it.
          </p>
        </SectionHeader>
        <Reveal delay={0.1} className="mt-8">
          <KnowledgeGraph />
        </Reveal>
      </section>

      <section id="hrm" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-16 sm:px-6" aria-labelledby="hrm-heading">
        <SectionHeader eyebrow="02 // HRM Dashboard" headingId="hrm-heading" title="HRM: people, attendance, performance.">
          <p>
            Workforce analytics with tabbed charts (donut, attendance bars,
            performance trend) and a directory you can filter by department.
          </p>
        </SectionHeader>
        <Reveal delay={0.1} className="mt-8">
          <HrmDashboard />
        </Reveal>
        <p className="mt-4 text-sm text-secondary">
          Want this for your company?{" "}
          <Link href="/services#quote" className="font-semibold text-accent underline underline-offset-4 transition-colors hover:text-primary">
            Scope it in 60 seconds
          </Link>
        </p>
      </section>

      <section id="crm" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-16 sm:px-6" aria-labelledby="crm-heading">
        <SectionHeader eyebrow="03 // CRM Pipeline" headingId="crm-heading" title="CRM: every deal, one pipeline.">
          <p>
            Drag deal cards between stages (or use each card&apos;s selector):
            open pipeline and closed-won totals recalculate instantly.
          </p>
        </SectionHeader>
        <Reveal delay={0.1} className="mt-8">
          <CrmDashboard />
        </Reveal>
        <p className="mt-4 text-sm text-secondary">
          Want this for your company?{" "}
          <Link href="/services#quote" className="font-semibold text-accent underline underline-offset-4 transition-colors hover:text-primary">
            Scope it in 60 seconds
          </Link>
        </p>
      </section>

      <section id="leads" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-16 sm:px-6" aria-labelledby="leads-heading">
        <SectionHeader eyebrow="04 // B2B Lead Generation" headingId="leads-heading" title="Leads scored by signals, not guesswork.">
          <p>
            Filter hot and warm accounts, select one, and read its grounded AI
            summary with the recommended next action.
          </p>
        </SectionHeader>
        <Reveal delay={0.1} className="mt-8">
          <LeadGenDashboard />
        </Reveal>
        <p className="mt-4 text-sm text-secondary">
          Want this for your company?{" "}
          <Link href="/services#quote" className="font-semibold text-accent underline underline-offset-4 transition-colors hover:text-primary">
            Scope it in 60 seconds
          </Link>
        </p>
      </section>

      <FinalCta />
    </div>
  );
}
