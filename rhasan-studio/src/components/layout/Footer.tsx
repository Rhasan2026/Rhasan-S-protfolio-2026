import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Mail, MapPin, ShieldCheck } from "lucide-react";
import { GithubIcon, FacebookIcon } from "@/components/brand/BrandIcons";
import { SOLUTIONS } from "@/lib/solutions";

const SERVICE_LINKS = [
  { href: "/services", label: "Software & SaaS Engineering" },
  { href: "/studio", label: "Image Post-Production Studio" },
  { href: "/growth", label: "SEO / GEO / AEO Growth" },
  { href: "/free-tools", label: "Free Tools & E-Books" },
];

const SOLUTION_LINKS = SOLUTIONS.slice(0, 4).map((s) => ({
  href: `/solutions/${s.slug}`,
  label: s.keyword.replace(/\b\w/g, (c) => c.toUpperCase()),
}));

const COMPANY_LINKS = [
  { href: "/about", label: "Founder Profile" },
  { href: "/#case-studies", label: "Case Studies" },
  { href: "/#architecture", label: "System Architecture" },
  { href: "/services#quote", label: "Quote Calculator" },
];

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border-subtle bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_0.95fr_0.85fr_1.2fr]">
          {/* Brand column */}
          <div>
            <Logo size={34} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-secondary">
              From Pixel-Perfect Visuals to Production AI, Rust &amp; REA Systems —
              full-stack engineering and creative post-production for ambitious teams.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent-emerald/25 bg-accent-emerald/10 px-3 py-1.5 font-mono text-[11px] text-accent-emerald">
              <ShieldCheck size={13} strokeWidth={2} />
              60-DAY FREE MAINTENANCE WARRANTY
            </p>
          </div>

          {/* Services */}
          <nav aria-label="Services">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-secondary transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Solutions (programmatic SEO mesh) */}
          <nav aria-label="Solutions">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SOLUTION_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-secondary transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-secondary transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="mailto:rbkhan00009@gmail.com"
                  className="flex items-center gap-2.5 text-secondary transition-colors hover:text-accent"
                >
                  <Mail size={15} strokeWidth={1.75} />
                  rbkhan00009@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/rbkhan007"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-secondary transition-colors hover:text-accent"
                >
                  <GithubIcon size={15} />
                  github.com/rbkhan007
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/rakibul.hassan.269825"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-secondary transition-colors hover:text-accent"
                >
                  <FacebookIcon size={15} />
                  Rakibul Hasan
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-secondary">
                <MapPin size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" />
                <span>
                  Dhaka &amp; Chirirbandar, Dinajpur 5240, Bangladesh
                  <br />
                  <span className="text-muted">Serving global remote clients</span>
                </span>
              </li>
              <li>
                <a
                  href="https://wa.me/8801774471120"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[13px] text-accent transition-colors hover:text-cyan-300"
                >
                  +880 1774-471120 (WhatsApp)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border-subtle pt-6 sm:flex-row">
          <p className="font-mono text-xs text-muted">
            © 2026 RhasanStudio — Rakibul Hasan (Rhasan@dev). All rights reserved.
          </p>
          <p className="flex items-center gap-2 font-mono text-xs text-muted">
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-emerald" />
            All systems operational · Built with Next.js 16 + Rust
          </p>
        </div>
      </div>
    </footer>
  );
}
