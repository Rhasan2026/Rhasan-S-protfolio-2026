import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/site";
import CopyrightYear from "@/components/layout/CopyrightYear";
import { Mail, MapPin, ShieldCheck, MessageCircle, ArrowUp } from "lucide-react";
import { GithubIcon, FacebookIcon } from "@/components/brand/BrandIcons";
import { SOLUTIONS } from "@/lib/solutions";

const SERVICE_LINKS = [
  { href: "/services", label: "Software & SaaS Engineering" },
  { href: "/studio", label: "Image Post-Production Studio" },
  { href: "/growth", label: "SEO / GEO / AEO Growth" },
  { href: "/free-tools", label: "Free Tools & E-Books" },
];

const SOLUTION_LINKS = SOLUTIONS.map((s) => ({
  href: `/solutions/${s.slug}`,
  label: s.keyword.replace(/\b\w/g, (c) => c.toUpperCase()),
}));

const COMPANY_LINKS = [
  { href: "/about", label: "Founder Profile" },
  { href: "/brand", label: "Brand Identity" },
  { href: "/work", label: "Product Demos" },
  { href: "/#case-studies", label: "Case Studies" },
  { href: "/#architecture", label: "System Architecture" },
  { href: "/services#quote", label: "Quote Calculator" },
  { href: "/guides/saas-pricing-guide", label: "SaaS Pricing Guide" },
];

export default function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden">
      {/* Aurora hairline: the footer's luminous roofline */}
      <div className="hairline-glow absolute inset-x-0 top-0" aria-hidden />

      <div className="border-t border-border-subtle bg-card/40">
        <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 lg:px-8 lg:pb-10">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_0.95fr_0.85fr_1.2fr]">
            {/* Brand column */}
            <div>
              <Logo size={34} />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-secondary">
                From Pixel-Perfect Visuals to Production AI, Rust &amp; REA Systems, 
                full-stack engineering and creative post-production for ambitious teams.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent-emerald/25 bg-accent-emerald/10 px-3 py-1.5 font-mono text-[11px] text-accent-emerald">
                <ShieldCheck size={13} strokeWidth={2} />
                60-DAY FREE MAINTENANCE WARRANTY
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  href="/services#quote"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent-solid px-4 py-2.5 text-[13px] font-semibold text-obsidian transition-colors hover:bg-cyan-400"
                >
                  Get a Free Quote
                </Link>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border-subtle px-4 py-2.5 text-[13px] font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
                >
                  <MessageCircle size={15} strokeWidth={2} /> WhatsApp
                </a>
              </div>
            </div>

            {/* Services */}
            <nav aria-label="Services">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-secondary">
                Services
              </h2>
              <ul className="mt-4 space-y-2.5">
                {SERVICE_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-secondary transition-colors hover:text-accent"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Solutions (programmatic SEO mesh) */}
            <nav aria-label="Solutions">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-secondary">
                Solutions
              </h2>
              <ul className="mt-4 space-y-2.5">
                {SOLUTION_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-secondary transition-colors hover:text-accent"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Company */}
            <nav aria-label="Company">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-secondary">
                Company
              </h2>
              <ul className="mt-4 space-y-2.5">
                {COMPANY_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-secondary transition-colors hover:text-accent"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div>
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-secondary">
                Direct Contact
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="group flex items-center gap-2.5 text-secondary transition-colors hover:text-accent"
                  >
                    <span className="icon-glass h-8 w-8 shrink-0 rounded-full">
                      <Mail size={14} strokeWidth={1.75} />
                    </span>
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/rbkhan007"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 text-secondary transition-colors hover:text-accent"
                  >
                    <span className="icon-glass h-8 w-8 shrink-0 rounded-full">
                      <GithubIcon size={14} />
                    </span>
                    github.com/rbkhan007
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/rakibul.hassan.269825"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 text-secondary transition-colors hover:text-accent"
                  >
                    <span className="icon-glass h-8 w-8 shrink-0 rounded-full">
                      <FacebookIcon size={14} />
                    </span>
                    Rakibul Hasan
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-secondary">
                  <span className="icon-glass h-8 w-8 shrink-0 rounded-full">
                    <MapPin size={14} strokeWidth={1.75} className="mx-auto" />
                  </span>
                  <span>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Chirirbandar%2C%20Dinajpur%2C%20Bangladesh"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-accent"
                    >
                      Chirirbandar, Dinajpur 5240, Bangladesh
                    </a>
                    <br />
                    <span className="text-secondary">Serving Ranirbandar, Parbatipur, Dinajpur Sadar, Khansama, Saidpur &amp; worldwide</span>
                  </span>
                </li>
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 text-secondary transition-colors hover:text-accent"
                  >
                    <span className="icon-glass h-8 w-8 shrink-0 rounded-full">
                      <MessageCircle size={14} strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-[13px]">+880 1774-471120 (WhatsApp)</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border-subtle pt-6 sm:flex-row">
            <p className="font-mono text-xs text-secondary">
              © <CopyrightYear /> Rhasan@dev (RhasanStudio), Rakibul Hasan. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <p className="font-mono text-xs text-secondary">Built with Next.js 16 + Rust</p>
              <a
                href="#top"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-secondary transition-colors hover:text-accent"
              >
                Back to top <ArrowUp size={13} strokeWidth={2.25} />
              </a>
            </div>
          </div>
        </div>

        {/* Giant watermark: the brand burned into the obsidian floor */}
        <div
          aria-hidden
          className="footer-watermark pointer-events-none -mb-[0.23em] select-none px-4 text-center font-display text-[15vw] leading-none tracking-[-0.04em] sm:text-[12vw] lg:text-[10.5vw]"
        >
          RHASAN@DEV
        </div>
      </div>
    </footer>
  );
}
