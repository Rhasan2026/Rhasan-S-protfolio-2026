import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Reveal } from "@/components/dynamic/DynamicLayouts";
import FinalCta from "@/components/ui/FinalCta";

export const metadata: Metadata = {
  title: "HRM & CRM Dashboard — Premium Material Dashboard",
  description:
    "A premium HRM and CRM mockup dashboard built with Material Design styling — employee directory, pipeline, attendance, performance and revenue analytics.",
  alternates: { canonical: "/dashboard" },
  openGraph: { title: "RhasanStudio HRM & CRM Dashboard", url: "/dashboard" },
};

const KPI = [
  { label: "Active Employees", value: "1,284", delta: "+12 this month", accent: "text-accent" },
  { label: "Open CRM Deals", value: "342", delta: "$1.84M pipeline", accent: "text-accent-emerald" },
  { label: "Avg. Performance", value: "92.4%", delta: "+3.1% YoY", accent: "text-accent-indigo" },
  { label: "Attendance Rate", value: "97.8%", delta: "2.2% absence", accent: "text-accent-rust" },
];

const EMPLOYEES = [
  { name: "Rakibul Hasan", role: "Founder & CTO", dept: "Engineering", status: "Active", score: 98 },
  { name: "Ayesha Rahman", role: "Product Designer", dept: "Design", status: "Active", score: 95 },
  { name: "Tanvir Ahmed", role: "Senior Engineer", dept: "Engineering", status: "Active", score: 94 },
  { name: "Nadia Islam", role: "CRM Lead", dept: "Sales", status: "On Leave", score: 91 },
  { name: "Sajid Khan", role: "DevOps Engineer", dept: "Engineering", status: "Active", score: 93 },
];

const DEALS = [
  { company: "Acme Corp", stage: "Negotiation", value: "$48,000", owner: "Nadia" },
  { company: "Globex Inc", stage: "Proposal", value: "$32,500", owner: "Tanvir" },
  { company: "Initech", stage: "Closed Won", value: "$65,000", owner: "Rakibul" },
  { company: "Umbrella Co", stage: "Lead", value: "$18,000", owner: "Ayesha" },
];

export default function DashboardPage() {
  return (
    <div className="bg-dot-grid">
      <PageHero
        eyebrow="/ HRM & CRM Dashboard"
        title="Premium Material"
        accentTitle="Dashboard."
        description={
          <>
            A complete HRM and CRM mockup built with Material Design styling —
            employee directory, deal pipeline, attendance, performance and
            revenue analytics, all in one obsidian glass surface.
          </>
        }
        ctas={
          <>
            <Link
              href="/studio"
              className="btn-premium inline-flex items-center gap-2"
            >
              Get your own dashboard
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-4 w-4">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-elevated"
            >
              Explore the services
            </Link>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {/* KPI row */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KPI.map((k, i) => (
            <Reveal key={k.label} delay={i * 0.08}>
              <div className="bento-card rounded-2xl p-5 spotlight-card group relative overflow-hidden">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">{k.label}</p>
                <p className={`mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] ${k.accent}`}>{k.value}</p>
                <p className="mt-1 text-[12px] text-secondary">{k.delta}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Main panels */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Employee directory */}
          <Reveal className="lg:col-span-2">
            <div className="bento-card rounded-2xl p-6">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">/ Employees</p>
              <h2 className="mt-2 font-display text-xl font-bold text-primary">Directory & Performance</h2>
              <div
                className="mt-4 overflow-x-auto"
                role="region"
                aria-label="Employee directory and performance scores"
                tabIndex={0}
              >
                <table className="w-full text-sm">
                  <caption className="sr-only">
                    Employee directory with role, department, status and performance score
                  </caption>
                  <thead>
                    <tr className="border-b border-border-subtle text-left font-mono text-[11px] uppercase tracking-widest text-muted">
                      <th className="py-2">Name</th>
                      <th className="py-2">Role</th>
                      <th className="py-2">Dept</th>
                      <th className="py-2">Status</th>
                      <th className="py-2 text-right">Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EMPLOYEES.map((e) => (
                      <tr key={e.name} className="border-b border-border-subtle/40">
                        <td className="py-2.5 font-medium text-primary">{e.name}</td>
                        <td className="py-2.5 text-secondary">{e.role}</td>
                        <td className="py-2.5 text-secondary">{e.dept}</td>
                        <td className="py-2.5">
                          <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${e.status === "Active" ? "bg-accent-emerald/15 text-accent-emerald" : "bg-accent-rust/15 text-accent-rust"}`}>{e.status}</span>
                        </td>
                        <td className="py-2.5 text-right font-mono text-accent">{e.score}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          {/* Attendance heatmap */}
          <Reveal>
            <div className="bento-card rounded-2xl p-6">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">/ Attendance</p>
              <h2 className="mt-2 font-display text-xl font-bold text-primary">Weekly Heatmap</h2>
              <div className="mt-4 grid grid-cols-7 gap-1.5">
                {Array.from({ length: 35 }).map((_, i) => {
                  const v = [0.2, 0.5, 0.9, 0.7, 0.3, 1, 0.8][i % 7];
                  return <div key={i} className="aspect-square rounded-md" style={{ background: `rgba(6,182,212,${v * 0.5 + 0.05})` }} />;
                })}
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-muted">
                <span>Mon</span><span>Sun</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* CRM pipeline */}
        <Reveal className="mt-6">
          <div className="bento-card rounded-2xl p-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">/ CRM Pipeline</p>
            <h2 className="mt-2 font-display text-xl font-bold text-primary">Open Deals</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {DEALS.map((d) => (
                <div key={d.company} className="rounded-xl border border-border-subtle bg-elevated p-4">
                  <p className="font-display font-bold text-primary">{d.company}</p>
                  <p className="mt-1 font-mono text-[11px] text-muted">{d.stage}</p>
                  <p className="mt-2 text-sm font-semibold text-accent-emerald">{d.value}</p>
                  <p className="mt-1 text-[11px] text-secondary">Owner: {d.owner}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Revenue chart */}
        <Reveal className="mt-6">
          <div className="bento-card rounded-2xl p-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">/ Revenue</p>
            <h2 className="mt-2 font-display text-xl font-bold text-primary">Monthly Recurring Revenue</h2>
            <div className="mt-4 flex h-40 items-end gap-2">
              {[34, 48, 42, 60, 55, 72, 68, 80, 74, 90, 86, 98].map((h, i) => (
                <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-accent-indigo to-accent" style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="mt-2 flex justify-between font-mono text-[10px] text-muted">
              <span>Jan</span><span>Dec</span>
            </div>
          </div>
        </Reveal>
      </section>

      <FinalCta />
    </div>
  );
}