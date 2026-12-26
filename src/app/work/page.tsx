import type { Metadata } from "next";
import { Users, LayoutGrid, Target, TrendingUp } from "lucide-react";
import { PageHero, Reveal } from "@/components/dynamic/DynamicLayouts";
import FinalCta from "@/components/ui/FinalCta";

export const metadata: Metadata = {
  title: "Work & Product Demos | HRM, CRM & B2B Lead Generation",
  description:
    "Working HRM, CRM and B2B lead generation interface mockups by Rakibul Hasan (Rhasan@dev), Senior Full-Stack Developer in Dinajpur, Bangladesh. Built with Next.js, Prisma and Supabase.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "RhasanStudio Work | HRM, CRM & B2B Lead Generation Demos",
    description:
      "Senior Full-Stack Developer, AI/RAG Systems Architect and Studio Lead. Interfaces clients can reach, not slideware.",
    url: "/work",
  },
};

/**
 * Product demo mockups. All names, companies and numbers below are sample
 * demo data for interface illustration, labelled as such on every panel.
 * The panels depict product UI; they contain no live controls.
 */
const HRM_KPI = [
  { label: "Active Employees", value: "128", delta: "+12 this month" },
  { label: "Attendance Rate", value: "97.8%", delta: "2.2% absence" },
  { label: "Avg. Performance", value: "92.4%", delta: "+3.1% this quarter" },
  { label: "Open Roles", value: "14", delta: "5 in engineering" },
];

const EMPLOYEES = [
  { name: "Rakibul Hasan", role: "Founder & Lead Architect", dept: "Engineering", status: "Active", score: 98 },
  { name: "Ayesha Rahman", role: "Product Designer", dept: "Design", status: "Active", score: 95 },
  { name: "Tanvir Ahmed", role: "Senior Engineer", dept: "Engineering", status: "Active", score: 94 },
  { name: "Nadia Islam", role: "CRM Lead", dept: "Sales", status: "On Leave", score: 91 },
  { name: "Sajid Khan", role: "DevOps Engineer", dept: "Engineering", status: "Active", score: 93 },
];

const CRM_COLUMNS: { stage: string; deals: { company: string; value: string; owner: string }[] }[] = [
  {
    stage: "New Lead",
    deals: [
      { company: "Northgate Textiles", value: "$18,000", owner: "AR" },
      { company: "Summit Electronics", value: "$24,500", owner: "TA" },
    ],
  },
  {
    stage: "Contacted",
    deals: [
      { company: "Delta Garments Ltd", value: "$24,000", owner: "NI" },
      { company: "Atlas Footwear BD", value: "$12,750", owner: "AR" },
    ],
  },
  {
    stage: "Proposal",
    deals: [
      { company: "Globex Inc", value: "$32,500", owner: "TA" },
      { company: "Padma Electronics", value: "$41,000", owner: "RH" },
    ],
  },
  {
    stage: "Closed Won",
    deals: [
      { company: "Initech", value: "$65,000", owner: "RH" },
      { company: "Acme Corp", value: "$48,000", owner: "NI" },
    ],
  },
];

const LEADS = [
  { company: "Northgate Textiles", sector: "Garments exporter, Gazipur", score: 92, source: "Website visits ×6", signal: "Pricing page, 2h ago" },
  { company: "Atlas Footwear BD", sector: "Footwear manufacturer, Dhaka", score: 87, source: "E-book download", signal: "Requested a quote, 1d ago" },
  { company: "Summit Electronics", sector: "Consumer electronics, Chattogram", score: 78, source: "AI image tool", signal: "Exported 14 images, 3d ago" },
  { company: "Padma Electronics", sector: "Appliance distributor, Khulna", score: 71, source: "Web search", signal: "Read the growth guide, 5d ago" },
];

function DemoChip() {
  return (
    <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-accent uppercase">
      Demo data
    </span>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export default function WorkPage() {
  return (
    <div className="bg-dot-grid">
      <PageHero
        eyebrow="/ Work & Product Demos"
        title="Interfaces clients can reach,"
        accentTitle="not slideware."
        description={
          <>
            I&apos;m Rakibul Hasan (Rhasan@dev), Senior Full-Stack Developer, AI/RAG
            Systems Architect and Studio Lead. Below are working HRM, CRM and B2B
            lead-generation interfaces built with the same Next.js, Prisma and
            Supabase stack as this site. Panels use sample demo data.
          </>
        }
      />

      {/* HRM mockup */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6" aria-labelledby="hrm-heading">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-accent uppercase">
              <Users size={14} strokeWidth={2} /> 01 // HRM Dashboard
            </p>
            <DemoChip />
          </div>
          <h2 id="hrm-heading" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em]">
            HRM: people, attendance, performance.
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HRM_KPI.map((kpi, i) => (
            <Reveal key={kpi.label} delay={i * 0.08}>
              <div className="bento-card rounded-2xl p-5">
                <p className="font-mono text-[11px] font-bold tracking-widest text-muted uppercase">{kpi.label}</p>
                <p className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-accent">{kpi.value}</p>
                <p className="mt-1 text-[12px] text-secondary">{kpi.delta}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-6">
          <div className="bento-card overflow-hidden rounded-2xl">
            <div className="border-b border-border-subtle px-5 py-4 sm:px-6">
              <h3 className="font-display text-base font-bold">Directory &amp; Performance</h3>
              <p className="text-xs text-muted">Attendance, department and performance review in one view</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-border-subtle text-left font-mono text-[11px] tracking-widest text-muted uppercase">
                    <th className="px-5 py-3 sm:px-6" scope="col">Employee</th>
                    <th className="py-3" scope="col">Role</th>
                    <th className="py-3" scope="col">Department</th>
                    <th className="py-3" scope="col">Status</th>
                    <th className="px-5 py-3 text-right sm:px-6" scope="col">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {EMPLOYEES.map((employee) => (
                    <tr key={employee.name} className="border-b border-border-subtle/40 last:border-0">
                      <td className="px-5 py-3 sm:px-6">
                        <span className="flex items-center gap-3">
                          <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 font-mono text-[10px] font-bold text-accent">
                            {initials(employee.name)}
                          </span>
                          <span className="font-medium text-primary">{employee.name}</span>
                        </span>
                      </td>
                      <td className="py-3 text-secondary">{employee.role}</td>
                      <td className="py-3 text-secondary">{employee.dept}</td>
                      <td className="py-3">
                        <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${employee.status === "Active" ? "bg-accent-emerald/15 text-accent-emerald" : "bg-accent-rust/15 text-accent-rust"}`}>
                          {employee.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right font-mono font-bold text-accent sm:px-6">{employee.score}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CRM mockup */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6" aria-labelledby="crm-heading">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-accent uppercase">
              <LayoutGrid size={14} strokeWidth={2} /> 02 // CRM Pipeline
            </p>
            <DemoChip />
          </div>
          <h2 id="crm-heading" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em]">
            CRM: every deal, one pipeline.
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            Leads enter scored, owners and next steps stay visible, and revenue
            never hides in a spreadsheet again.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CRM_COLUMNS.map((column) => (
              <div key={column.stage} className="bento-card rounded-2xl p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-mono text-[11px] font-bold tracking-widest text-muted uppercase">{column.stage}</h3>
                  <span className="rounded-full bg-white/5 px-2 py-0.5 font-mono text-[10px] text-secondary">{column.deals.length}</span>
                </div>
                <ul className="space-y-2.5">
                  {column.deals.map((deal) => (
                    <li key={deal.company} className="rounded-xl border border-border-subtle bg-elevated/60 p-3">
                      <p className="text-[13px] font-semibold text-primary">{deal.company}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="font-mono text-[12px] font-bold text-accent">{deal.value}</span>
                        <span aria-hidden className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/15 font-mono text-[9px] font-bold text-accent">
                          {deal.owner}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* B2B lead generation mockup */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6" aria-labelledby="leads-heading">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-accent uppercase">
              <Target size={14} strokeWidth={2} /> 03 // B2B Lead Generation
            </p>
            <DemoChip />
          </div>
          <h2 id="leads-heading" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em]">
            Leads scored by signals, not guesswork.
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            Website visits, downloads and quote requests become a ranked pipeline,
            with an AI account summary grounded in your own CRM notes.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="bento-card h-full overflow-hidden rounded-2xl">
              <div className="border-b border-border-subtle px-5 py-4 sm:px-6">
                <h3 className="flex items-center gap-2 font-display text-base font-bold">
                  <TrendingUp size={16} strokeWidth={2} className="text-accent" /> Hot accounts this week
                </h3>
              </div>
              <ul className="divide-y divide-border-subtle/60">
                {LEADS.map((lead) => (
                  <li key={lead.company} className="flex items-center gap-4 px-5 py-4 sm:px-6">
                    <span
                      aria-label={`Intent score ${lead.score} of 100`}
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-extrabold ${lead.score >= 85 ? "bg-accent-emerald/15 text-accent-emerald" : lead.score >= 75 ? "bg-accent/15 text-accent" : "bg-white/5 text-secondary"}`}
                    >
                      {lead.score}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-primary">{lead.company}</span>
                      <span className="block truncate text-xs text-muted">{lead.sector}</span>
                    </span>
                    <span className="hidden text-right sm:block">
                      <span className="block text-xs text-secondary">{lead.source}</span>
                      <span className="block font-mono text-[11px] text-accent">{lead.signal}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="bento-card flex h-full flex-col rounded-2xl p-6">
              <p className="font-mono text-[11px] font-bold tracking-widest text-accent uppercase">AI account summary</p>
              <p className="mt-3 text-[15px] leading-relaxed text-primary">
                Northgate Textiles visited pricing six times in two days and downloaded
                the RAG playbook. Budget signals look strong: recommend a same-day
                introduction call with the exported-catalog use case.
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Summary sources">
                {["CRM notes", "Website visits", "E-book download", "Quote request"].map((source) => (
                  <li key={source} className="rounded-lg border border-border-subtle bg-elevated px-2 py-1 font-mono text-[11px] text-secondary">
                    {source}
                  </li>
                ))}
              </ul>
              <p className="mt-auto border-t border-border-subtle pt-4 font-mono text-[11px] text-muted">
                Grounded in your CRM data · No invented facts · Human approves outreach
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
