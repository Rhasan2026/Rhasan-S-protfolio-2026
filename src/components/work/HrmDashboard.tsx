"use client";

import { useMemo, useState } from "react";
import { Users } from "lucide-react";
import { BarRow, Donut, LineChart } from "@/components/work/charts";

/**
 * Interactive HRM demo dashboard.
 * Tabs switch chart views (workforce donut, attendance bars, performance
 * trend); department chips filter the employee table for real.
 * All people/numbers are labelled sample demo data.
 */
const KPI = [
  { label: "Active Employees", value: "128", delta: "+12 this month" },
  { label: "Attendance Rate", value: "97.8%", delta: "2.2% absence" },
  { label: "Avg. Performance", value: "92.4%", delta: "+3.1% this quarter" },
  { label: "Open Roles", value: "14", delta: "5 in engineering" },
];

const WORKFORCE = [
  { label: "Engineering", value: 52, color: "#06B6D4" },
  { label: "Design", value: 24, color: "#6366F1" },
  { label: "Sales", value: 31, color: "#10B981" },
  { label: "Operations", value: 21, color: "#F97316" },
];

const ATTENDANCE = [
  { label: "Engineering", value: 97 },
  { label: "Design", value: 96 },
  { label: "Sales", value: 98 },
  { label: "Operations", value: 95 },
];

const PERFORMANCE_TREND = [
  { label: "Jul", value: 88 },
  { label: "Aug", value: 90 },
  { label: "Sep", value: 89 },
  { label: "Oct", value: 92 },
  { label: "Nov", value: 93 },
  { label: "Dec", value: 92 },
];

const EMPLOYEES = [
  { name: "Rakibul Hasan", role: "Founder & Lead Architect", dept: "Engineering", status: "Active", score: 98 },
  { name: "Ayesha Rahman", role: "Product Designer", dept: "Design", status: "Active", score: 95 },
  { name: "Tanvir Ahmed", role: "Senior Engineer", dept: "Engineering", status: "Active", score: 94 },
  { name: "Nadia Islam", role: "CRM Lead", dept: "Sales", status: "On Leave", score: 91 },
  { name: "Sajid Khan", role: "DevOps Engineer", dept: "Engineering", status: "Active", score: 93 },
  { name: "Mim Chowdhury", role: "People Operations", dept: "Operations", status: "Active", score: 90 },
];

const DEPARTMENTS = ["All", "Engineering", "Design", "Sales", "Operations"] as const;
type Tab = "overview" | "attendance" | "performance";

const TABS: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "attendance", label: "Attendance" },
  { id: "performance", label: "Performance" },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export default function HrmDashboard() {
  const [tab, setTab] = useState<Tab>("overview");
  const [dept, setDept] = useState<(typeof DEPARTMENTS)[number]>("All");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EMPLOYEES.filter(
      (e) =>
        (dept === "All" || e.dept === dept) &&
        (q === "" || `${e.name} ${e.role} ${e.dept}`.toLowerCase().includes(q)),
    );
  }, [dept, query]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {KPI.map((kpi) => (
          <div key={kpi.label} className="bento-card rounded-2xl p-5">
            <p className="font-mono text-[11px] font-bold tracking-widest text-muted uppercase">{kpi.label}</p>
            <p className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-accent">{kpi.value}</p>
            <p className="mt-1 text-[12px] text-secondary">{kpi.delta}</p>
          </div>
        ))}
      </div>

      <div className="bento-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-primary">
            <Users size={17} strokeWidth={2} className="text-accent" /> Workforce analytics
          </h3>
          <div role="tablist" aria-label="HRM chart views" className="flex flex-wrap rounded-xl border border-border-subtle bg-elevated/60 p-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`rounded-lg px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-widest uppercase transition-colors ${
                  tab === t.id ? "bg-accent-solid text-obsidian" : "text-secondary hover:text-primary"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5" role="tabpanel">
          {tab === "overview" && (
            <div className="flex flex-wrap items-center gap-8">
              <Donut data={WORKFORCE} />
              <ul className="min-w-[200px] flex-1 space-y-2.5">
                {WORKFORCE.map((seg) => (
                  <li key={seg.label} className="flex items-center justify-between gap-4 text-sm">
                    <span className="flex items-center gap-2 text-secondary">
                      <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: seg.color }} />
                      {seg.label}
                    </span>
                    <span className="font-mono font-bold text-primary">{seg.value} people</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {tab === "attendance" && (
            <div className="space-y-4">
              {ATTENDANCE.map((row) => (
                <BarRow key={row.label} label={`${row.label} attendance`} value={row.value} color="#10B981" />
              ))}
              <p className="pt-1 font-mono text-[11px] text-muted">COMPANY AVERAGE 96.5% · TARGET 95%</p>
            </div>
          )}
          {tab === "performance" && (
            <div>
              <LineChart data={PERFORMANCE_TREND} label="Average performance score by month, July to December" />
              <p className="mt-1 font-mono text-[11px] text-muted">AVERAGE PERFORMANCE SCORE (%) · LAST 6 MONTHS</p>
            </div>
          )}
        </div>
      </div>

      <div className="bento-card overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-5 py-4 sm:px-6">
          <div>
            <h3 className="font-display text-base font-bold text-primary">Directory &amp; Performance</h3>
            <p className="text-xs text-muted">
              Showing {filtered.length} of {EMPLOYEES.length} team members
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="sr-only" htmlFor="hrm-search">Search employees</label>
            <input
              id="hrm-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or role…"
              className="w-48 rounded-xl border border-border-subtle bg-elevated px-3.5 py-2 text-sm text-primary placeholder:text-muted focus:border-accent/60 focus:outline-none"
            />
            <div role="group" className="flex flex-wrap gap-1.5" aria-label="Filter employees by department">
            {DEPARTMENTS.map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={dept === d}
                onClick={() => setDept(d)}
                className={`rounded-full border px-3 py-1.5 font-mono text-[11px] font-bold transition-colors ${
                  dept === d
                    ? "border-accent bg-accent-solid text-obsidian"
                    : "border-border-subtle text-secondary hover:border-accent hover:text-accent"
                }`}
              >
                {d}
              </button>
            ))}
            </div>
          </div>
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
              {filtered.map((employee) => (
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
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-6 text-center text-sm text-muted sm:px-6">
                    No sample employees in this department yet. Try another filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
