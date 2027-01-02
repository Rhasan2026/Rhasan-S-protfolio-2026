import { Briefcase, CalendarCheck, Cpu, Gauge } from "lucide-react";

/**
 * TrustStrip: compact social-proof band shared by content pages.
 *
 * Values are identical to the home hero's TRUST_ITEMS so every surface tells
 * the same story: 20+ apps shipped, 26+ AI models integrated, enforced Core Web
 * Vitals, and 2 months of free maintenance.
 */
const ITEMS = [
  { icon: Briefcase, value: "20+", label: "Production Apps Delivered" },
  { icon: Cpu, value: "26+", label: "AI Models Integrated" },
  { icon: Gauge, value: "CWV", label: "Performance Budgets" },
  { icon: CalendarCheck, value: "2 Months", label: "Free Maintenance" },
];

export default function TrustStrip() {
  return (
    <section
      role="region"
      aria-label="Studio track record"
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6"
    >
      <dl className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
        {ITEMS.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent"
            >
              <item.icon size={18} strokeWidth={2} />
            </span>
            <div>
              <dt className="font-mono text-lg font-extrabold leading-none tracking-[-0.02em] text-primary">
                {item.value}
              </dt>
              <dd className="mt-1 font-mono text-[10px] font-bold uppercase leading-tight tracking-widest text-muted">
                {item.label}
              </dd>
            </div>
          </div>
        ))}
      </dl>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border-subtle pt-4">
        <p className="text-[11px] font-bold uppercase tracking-widest text-accent">Watch &amp; learn</p>
        <a href="https://www.youtube.com/@RhasanCD" target="_blank" rel="noopener noreferrer" aria-label="RhasanCD office and product tours on YouTube" className="text-sm text-secondary transition-colors hover:text-accent">
          Office &amp; product tours — @RhasanCD
        </a>
        <a href="https://www.youtube.com/@RhasanStudio" target="_blank" rel="noopener noreferrer" aria-label="RhasanStudio software courses on YouTube" className="text-sm text-secondary transition-colors hover:text-accent">
          Software courses — @RhasanStudio
        </a>
      </div>
    </section>
  );
}