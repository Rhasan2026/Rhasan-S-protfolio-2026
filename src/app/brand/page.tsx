import type { Metadata } from "next";
import { LogoMark } from "@/components/brand/Logo";
import { Reveal } from "@/components/dynamic/DynamicLayouts";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

/**
 * Brand identity page: the RhasanStudio (Rhasan@dev) visual system in one
 * place: logo suite, animated loading mark, dual-tone service icons, color
 * tokens, typography and collateral mockups. Static artwork strings below
 * are the approved kit artwork (no user input is ever rendered here).
 */

export const metadata: Metadata = {
  title: "Brand Identity & Logo System (Rhasan@dev)",
  description: "The RhasanStudio (Rhasan@dev) identity system: isometric RH logo suite, dual-tone service icons, obsidian and cyan tokens, and typography.",
  alternates: { canonical: "/brand" },
  openGraph: {
    title: "RhasanStudio Brand Identity & Logo System",
    description:
      "Logo suite, service icons, color tokens, typography and mockups for the Rhasan@dev agency brand.",
    url: "/brand",
  },
};

const PRIMARY_SVG = `<svg width="188" height="188" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="RhasanStudio Primary Logo"><defs><linearGradient id="rhasanGradMain" x1="20" y1="18" x2="100" y2="102" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#22D3EE" /><stop offset="50%" stop-color="#6366F1" /><stop offset="100%" stop-color="#8B5CF6" /></linearGradient><linearGradient id="glassFillMain" x1="20" y1="18" x2="100" y2="102" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#06B6D4" stop-opacity="0.22" /><stop offset="55%" stop-color="#6366F1" stop-opacity="0.10" /><stop offset="100%" stop-color="#8B5CF6" stop-opacity="0.16" /></linearGradient></defs><path d="M28 40L60 21.5L81 33.5L74 37.5L60 29.5L35 44L28 40Z" fill="url(#glassFillMain)" stroke="url(#rhasanGradMain)" stroke-width="2.8" stroke-linejoin="round" /><path d="M28 40L48 51.5C53.5 54.7 56 59 56 64.5C56 69.5 53 72.8 48.5 72.2L58.5 96L50 91.2L40.5 68.5L35 65.4V83L28 79V40Z" fill="url(#glassFillMain)" stroke="url(#rhasanGradMain)" stroke-width="2.8" stroke-linejoin="round" /><path d="M35 50.5L46 56.8C48.2 58.1 49.2 60.1 49.2 62.5C49.2 64.8 48 65.9 46 64.8L35 58.5V50.5Z" fill="#09090B" stroke="url(#rhasanGradMain)" stroke-width="2" stroke-linejoin="round" /><path d="M62.5 55L69.5 51V66.5L85 57.5V42L92 38V77L85 81V65.5L69.5 74.5V90L62.5 94V55Z" fill="url(#glassFillMain)" stroke="url(#rhasanGradMain)" stroke-width="2.8" stroke-linejoin="round" /><circle cx="50" cy="31" r="3.4" fill="#22D3EE" /><circle cx="31.5" cy="62" r="2.8" fill="#22D3EE" /><circle cx="66" cy="72" r="3" fill="#22D3EE" /><circle cx="88.5" cy="59" r="3" fill="#22D3EE" /></svg>`;

const HORIZONTAL_SVG = `<svg width="248" height="58" viewBox="0 0 248 58" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="hGrad" x1="20" y1="18" x2="100" y2="102" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#22D3EE" /><stop offset="50%" stop-color="#6366F1" /><stop offset="100%" stop-color="#8B5CF6" /></linearGradient><linearGradient id="hGlass" x1="20" y1="18" x2="100" y2="102" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#06B6D4" stop-opacity="0.22" /><stop offset="55%" stop-color="#6366F1" stop-opacity="0.10" /><stop offset="100%" stop-color="#8B5CF6" stop-opacity="0.16" /></linearGradient></defs><g transform="translate(0, 1) scale(0.47)"><path d="M28 40L60 21.5L81 33.5L74 37.5L60 29.5L35 44L28 40Z" fill="url(#hGlass)" stroke="url(#hGrad)" stroke-width="2.8" stroke-linejoin="round" /><path d="M28 40L48 51.5C53.5 54.7 56 59 56 64.5C56 69.5 53 72.8 48.5 72.2L58.5 96L50 91.2L40.5 68.5L35 65.4V83L28 79V40Z" fill="url(#hGlass)" stroke="url(#hGrad)" stroke-width="2.8" stroke-linejoin="round" /><path d="M35 50.5L46 56.8C48.2 58.1 49.2 60.1 49.2 62.5C49.2 64.8 48 65.9 46 64.8L35 58.5V50.5Z" fill="#09090B" stroke="url(#hGrad)" stroke-width="2" stroke-linejoin="round" /><path d="M62.5 55L69.5 51V66.5L85 57.5V42L92 38V77L85 81V65.5L69.5 74.5V90L62.5 94V55Z" fill="url(#hGlass)" stroke="url(#hGrad)" stroke-width="2.8" stroke-linejoin="round" /><circle cx="50" cy="31" r="3.4" fill="#22D3EE" /><circle cx="31.5" cy="62" r="2.8" fill="#22D3EE" /><circle cx="66" cy="72" r="3" fill="#22D3EE" /><circle cx="88.5" cy="59" r="3" fill="#22D3EE" /></g><text x="64" y="32" fill="#FAFAFA" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" letter-spacing="-0.03em">Rhasan<tspan fill="#06B6D4">@dev</tspan></text><text x="65" y="46" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="8.5" letter-spacing="0.18em">RHASANSTUDIO</text></svg>`;

const MONO_SVG = `<svg width="96" height="96" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28 40L60 21.5L81 33.5L74 37.5L60 29.5L35 44L28 40Z" fill="#FAFAFA" fill-opacity="0.12" stroke="#FAFAFA" stroke-width="2.8" stroke-linejoin="round" /><path d="M28 40L48 51.5C53.5 54.7 56 59 56 64.5C56 69.5 53 72.8 48.5 72.2L58.5 96L50 91.2L40.5 68.5L35 65.4V83L28 79V40Z" fill="#FAFAFA" fill-opacity="0.12" stroke="#FAFAFA" stroke-width="2.8" stroke-linejoin="round" /><path d="M35 50.5L46 56.8C48.2 58.1 49.2 60.1 49.2 62.5C49.2 64.8 48 65.9 46 64.8L35 58.5V50.5Z" fill="#09090B" stroke="#FAFAFA" stroke-width="2" stroke-linejoin="round" /><path d="M62.5 55L69.5 51V66.5L85 57.5V42L92 38V77L85 81V65.5L69.5 74.5V90L62.5 94V55Z" fill="#FAFAFA" fill-opacity="0.12" stroke="#FAFAFA" stroke-width="2.8" stroke-linejoin="round" /><circle cx="50" cy="31" r="3.4" fill="#FAFAFA" /><circle cx="31.5" cy="62" r="2.8" fill="#FAFAFA" /><circle cx="66" cy="72" r="3" fill="#FAFAFA" /><circle cx="88.5" cy="59" r="3" fill="#FAFAFA" /></svg>`;

const APPICON_SVG = `<svg width="96" height="96" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="appRhGrad" x1="20" y1="18" x2="100" y2="102" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#22D3EE" /><stop offset="50%" stop-color="#6366F1" /><stop offset="100%" stop-color="#8B5CF6" /></linearGradient></defs><rect width="120" height="120" rx="26" fill="#09090B" /><path d="M28 40L60 21.5L81 33.5L74 37.5L60 29.5L35 44L28 40Z" fill="#06B6D4" fill-opacity="0.22" stroke="url(#appRhGrad)" stroke-width="2.8" stroke-linejoin="round" /><path d="M28 40L48 51.5C53.5 54.7 56 59 56 64.5C56 69.5 53 72.8 48.5 72.2L58.5 96L50 91.2L40.5 68.5L35 65.4V83L28 79V40Z" fill="#06B6D4" fill-opacity="0.18" stroke="url(#appRhGrad)" stroke-width="2.8" stroke-linejoin="round" /><path d="M35 50.5L46 56.8C48.2 58.1 49.2 60.1 49.2 62.5C49.2 64.8 48 65.9 46 64.8L35 58.5V50.5Z" fill="#09090B" stroke="url(#appRhGrad)" stroke-width="2" stroke-linejoin="round" /><path d="M62.5 55L69.5 51V66.5L85 57.5V42L92 38V77L85 81V65.5L69.5 74.5V90L62.5 94V55Z" fill="#6366F1" fill-opacity="0.18" stroke="url(#appRhGrad)" stroke-width="2.8" stroke-linejoin="round" /><circle cx="50" cy="31" r="3.4" fill="#22D3EE" /><circle cx="31.5" cy="62" r="2.8" fill="#22D3EE" /><circle cx="66" cy="72" r="3" fill="#22D3EE" /><circle cx="88.5" cy="59" r="3" fill="#22D3EE" /></svg>`;

const LOADING_SVG = `<svg width="104" height="104" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="RhasanStudio Loading Logo"><defs><linearGradient id="loadRhGrad" x1="20" y1="18" x2="100" y2="102" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#22D3EE" /><stop offset="50%" stop-color="#6366F1" /><stop offset="100%" stop-color="#8B5CF6" /></linearGradient><linearGradient id="loadRhGlass" x1="20" y1="18" x2="100" y2="102" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#06B6D4" stop-opacity="0.22" /><stop offset="55%" stop-color="#6366F1" stop-opacity="0.10" /><stop offset="100%" stop-color="#8B5CF6" stop-opacity="0.16" /></linearGradient></defs><path class="rh-loader-stroke" d="M28 40L60 21.5L81 33.5L74 37.5L60 29.5L35 44L28 40Z" fill="url(#loadRhGlass)" stroke="url(#loadRhGrad)" stroke-width="2.8" stroke-linejoin="round" /><path class="rh-loader-stroke" style="animation-delay:0.25s" d="M28 40L48 51.5C53.5 54.7 56 59 56 64.5C56 69.5 53 72.8 48.5 72.2L58.5 96L50 91.2L40.5 68.5L35 65.4V83L28 79V40Z" fill="url(#loadRhGlass)" stroke="url(#loadRhGrad)" stroke-width="2.8" stroke-linejoin="round" /><path d="M35 50.5L46 56.8C48.2 58.1 49.2 60.1 49.2 62.5C49.2 64.8 48 65.9 46 64.8L35 58.5V50.5Z" fill="#09090B" stroke="url(#loadRhGrad)" stroke-width="2" stroke-linejoin="round" /><path class="rh-loader-stroke" style="animation-delay:0.5s" d="M62.5 55L69.5 51V66.5L85 57.5V42L92 38V77L85 81V65.5L69.5 74.5V90L62.5 94V55Z" fill="url(#loadRhGlass)" stroke="url(#loadRhGrad)" stroke-width="2.8" stroke-linejoin="round" /><circle class="rh-loader-node" cx="50" cy="31" r="3.4" fill="#22D3EE" /><circle class="rh-loader-node" style="animation-delay:0.35s" cx="31.5" cy="62" r="2.8" fill="#22D3EE" /><circle class="rh-loader-node" style="animation-delay:0.7s" cx="66" cy="72" r="3" fill="#22D3EE" /><circle class="rh-loader-node" style="animation-delay:1.05s" cx="88.5" cy="59" r="3" fill="#22D3EE" /></svg>`;

const SERVICE_ICONS: { title: string; role: string; svg: string }[] = [
  {
    title: "Rust & WASM",
    role: "Sub-5ms microservices",
    svg: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="8" fill="#F97316" fill-opacity="0.15" stroke="#F97316" stroke-width="1.75"/><path d="M12 2V5M12 19V22M2 12H5M19 12H22M4.93 4.93L7.05 7.05M16.95 16.95L19.07 19.07M19.07 4.93L16.95 7.05M7.05 16.95L4.93 19.07" stroke="#F97316" stroke-width="1.75" stroke-linecap="round"/><path d="M9.5 15V9H13C14.1 9 15 9.9 15 11C15 12.1 14.1 13 13 13H9.5M13 13L15 15" stroke="#FAFAFA" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  },
  {
    title: "REA Engine",
    role: "Real-time enterprise agents",
    svg: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><polygon points="12,2 21,6.5 21,17.5 12,22 3,17.5 3,6.5" fill="#06B6D4" fill-opacity="0.14" stroke="#06B6D4" stroke-width="1.75" stroke-linejoin="round"/><path d="M13 7L9.5 12.5H12.5L11 17L14.5 11.5H11.5L13 7Z" fill="#10B981" stroke="#10B981" stroke-width="1.2" stroke-linejoin="round"/><circle cx="12" cy="2" r="1.5" fill="#6366F1"/><circle cx="21" cy="17.5" r="1.5" fill="#6366F1"/><circle cx="3" cy="17.5" r="1.5" fill="#6366F1"/></svg>`,
  },
  {
    title: "Full-Stack Web",
    role: "Next.js, Prisma & Postgres",
    svg: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="3" width="20" height="7" rx="2" fill="#06B6D4" fill-opacity="0.15" stroke="#06B6D4" stroke-width="1.75"/><rect x="2" y="14" width="20" height="7" rx="2" fill="#6366F1" fill-opacity="0.15" stroke="#6366F1" stroke-width="1.75"/><circle cx="6" cy="6.5" r="1" fill="#06B6D4"/><circle cx="6" cy="17.5" r="1" fill="#10B981"/><path d="M10 6.5H18M10 17.5H18" stroke="#FAFAFA" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  },
  {
    title: "AI & pgvector RAG",
    role: "26+ model LLM gateway",
    svg: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="4" fill="#06B6D4" fill-opacity="0.2" stroke="#06B6D4" stroke-width="1.75"/><circle cx="4" cy="5" r="2" stroke="#6366F1" stroke-width="1.75"/><circle cx="20" cy="5" r="2" stroke="#6366F1" stroke-width="1.75"/><circle cx="4" cy="19" r="2" stroke="#10B981" stroke-width="1.75"/><circle cx="20" cy="19" r="2" stroke="#10B981" stroke-width="1.75"/><path d="M5.7 6.5L9.2 9.5M18.3 6.5L14.8 9.5M5.7 17.5L9.2 14.5M18.3 17.5L14.8 14.5" stroke="#A1A1AA" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  },
  {
    title: "Three.js 3D Web",
    role: "Interactive WebGL scenes",
    svg: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#6366F1" fill-opacity="0.15" stroke="#6366F1" stroke-width="1.75" stroke-linejoin="round"/><polyline points="3.3,7.2 12,12.2 20.7,7.2" stroke="#06B6D4" stroke-width="1.75"/><line x1="12" y1="22" x2="12" y2="12.2" stroke="#06B6D4" stroke-width="1.75"/></svg>`,
  },
  {
    title: "SEO / GEO / AEO",
    role: "Search & AI citations",
    svg: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 17L9 11L13 15L21 7" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 7H21V13" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="11" r="2" fill="#09090B" stroke="#06B6D4" stroke-width="1.75"/></svg>`,
  },
  {
    title: "Pro Image Studio",
    role: "Clipping path ($0.25/img)",
    svg: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 19L19 12L22 15L15 22L12 19Z" fill="#06B6D4" fill-opacity="0.2" stroke="#06B6D4" stroke-width="1.75" stroke-linejoin="round"/><path d="M18 13L16.5 5.5L2 2L5.5 16.5L13 18L18 13Z" stroke="#FAFAFA" stroke-width="1.75" stroke-linejoin="round"/><path d="M2 2L9.5 9.5" stroke="#6366F1" stroke-width="1.75" stroke-linecap="round"/><circle cx="11" cy="11" r="1.5" fill="#06B6D4"/></svg>`,
  },
];

const COLORS = [
  { name: "Obsidian Black", token: "--bg-obsidian", hex: "#09090B", role: "Primary page background" },
  { name: "Surface Card", token: "--surface-card", hex: "#111114", role: "Bento & pricing cards" },
  { name: "Elevated Surface", token: "--surface-elevated", hex: "#18181B", role: "Inputs & modals" },
  { name: "Electric Cyan", token: "--accent-cyan", hex: "#06B6D4", role: "Primary CTA & REA streams" },
  { name: "Indigo Glow", token: "--accent-indigo", hex: "#6366F1", role: "AI/RAG & 3D accents" },
  { name: "Rust Ember", token: "--accent-rust", hex: "#F97316", role: "Rust & WASM pills" },
  { name: "Emerald Pulse", token: "--accent-emerald", hex: "#10B981", role: "60-day warranty & live status" },
  { name: "Text Primary", token: "--text-primary", hex: "#FAFAFA", role: "Headings & key metrics" },
];

export default function BrandPage() {
  return (
    <div className="bg-dot-grid">
      <main className="mx-auto max-w-6xl space-y-20 px-4 py-12 sm:px-6 lg:py-16">
        {/* Anchor nav */}
        <nav aria-label="Brand kit sections" className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] font-bold tracking-widest text-muted uppercase">
          <a href="#logos" className="transition-colors hover:text-accent">Logos</a>
          <a href="#icons" className="transition-colors hover:text-accent">Service Icons</a>
          <a href="#colors" className="transition-colors hover:text-accent">Colors</a>
          <a href="#typography" className="transition-colors hover:text-accent">Typography</a>
          <a href="#collateral" className="transition-colors hover:text-accent">Mockups</a>
        </nav>

        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl border border-border-subtle bg-elevated/60 p-8 sm:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Brand", href: "/brand" }]} className="mb-5" />
              <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">
                / Brand Identity
              </p>
              <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
                <span className="text-gradient-brand">RhasanStudio</span>
                <br />
                Brand Identity Kit
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
                “From Pixel-Perfect Visuals to Production AI, Rust &amp; REA Systems.”
                A precision-engineered visual system featuring scalable SVG logos, lockup
                variations, dual-tone service icons, color tokens, typography rules, and
                agency collateral.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a href="#logos" className="rounded-xl bg-accent-solid px-5 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-cyan-400">
                  View the logo suite
                </a>
                <a href="#icons" className="rounded-xl border border-border-subtle bg-elevated px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent">
                  See service icons
                </a>
              </div>
            </div>
            <div className="flex items-center justify-center lg:col-span-5">
              <div className="checkerboard flex w-full max-w-sm flex-col items-center justify-center rounded-2xl border border-border-subtle p-9">
                <div dangerouslySetInnerHTML={{ __html: PRIMARY_SVG }} />
                <div className="mt-4 text-center">
                  <div className="font-display text-2xl font-extrabold tracking-tight">
                    Rhasan<span className="text-accent">@dev</span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] tracking-[0.22em] text-muted uppercase">
                    Engineering • AI • 3D • Studio
                  </div>
                </div>
                <div className="mt-5 grid w-full grid-cols-2 gap-2 border-t border-border-subtle pt-4 font-mono text-[10px] text-secondary">
                  <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-white" />R+H Monogram</div>
                  <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent" />AI &amp; Bezier Node</div>
                  <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent-rust" />Rust/REA Core</div>
                  <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent-emerald" />Live SLA Pulse</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Logo suite */}
        <section id="logos" className="scroll-mt-28 space-y-6">
          <Reveal>
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">01 // Identity Marks</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">Logo Suite &amp; Lockups</h2>
            <p className="mt-2 text-sm text-secondary">One mark, three production lockups: the navbar runs the horizontal @dev lockup, the app icon serves favicons and touch icons.</p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="bento-card min-w-0 rounded-2xl p-6">
              <div className="flex h-44 items-center justify-center rounded-xl border border-border-subtle bg-obsidian p-6 [&_svg]:h-auto [&_svg]:max-w-full">
                <div dangerouslySetInnerHTML={{ __html: HORIZONTAL_SVG }} />
              </div>
              <h3 className="mt-4 font-display text-base font-bold">Horizontal Lockup</h3>
              <p className="text-xs text-secondary">Navbar, headers &amp; email signatures</p>
            </div>
            <div className="bento-card min-w-0 rounded-2xl p-6">
              <div className="flex h-44 items-center justify-center rounded-xl border border-border-subtle bg-obsidian p-6 [&_svg]:h-auto [&_svg]:max-w-full">
                <div dangerouslySetInnerHTML={{ __html: MONO_SVG }} />
              </div>
              <h3 className="mt-4 font-display text-base font-bold">Monochrome White</h3>
              <p className="text-xs text-secondary">Watermarks, stamps &amp; dark apparel</p>
            </div>
            <div className="bento-card min-w-0 rounded-2xl p-6">
              <div className="flex h-44 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 p-6">
                <div dangerouslySetInnerHTML={{ __html: APPICON_SVG }} />
              </div>
              <h3 className="mt-4 font-display text-base font-bold">App Icon / Favicon</h3>
              <p className="text-xs text-secondary">Light backgrounds, invoices &amp; print</p>
            </div>
          </div>

          {/* Animated loading logo */}
          <div className="bento-card relative overflow-hidden rounded-2xl p-6 sm:p-8">
            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="flex flex-col items-center justify-center rounded-2xl border border-border-subtle bg-obsidian/90 p-10 lg:col-span-5">
                <div className="rh-loader-float">
                  <div dangerouslySetInnerHTML={{ __html: LOADING_SVG }} />
                </div>
                <div className="mt-4 w-36 overflow-hidden rounded-full bg-white/10 p-0.5">
                  <div className="rh-loader-bar h-1 w-14 rounded-full bg-gradient-to-r from-accent via-accent-indigo to-accent-emerald" />
                </div>
                <span className="mt-3 font-mono text-[10px] tracking-[0.26em] text-muted uppercase">Initializing System…</span>
              </div>
              <div className="space-y-4 lg:col-span-7">
                <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">Animated Preloader</p>
                <h3 className="font-display text-2xl font-bold">3D Isometric Loading Logo</h3>
                <p className="max-w-xl text-sm leading-relaxed text-secondary">
                  A lightweight pure-CSS animated SVG built for loading screens and page
                  transitions: staggered stroke-draw flow, floating elevation, pulsing
                  nodes and a shimmer bar. Motion pauses automatically for visitors with
                  reduced-motion preferences.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Service icons */}
        <section id="icons" className="scroll-mt-28 space-y-6">
          <Reveal>
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">02 // Dual-Tone Iconography</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">7 Custom Service Pillar Icons</h2>
            <p className="mt-2 text-sm text-secondary">All icons share a consistent 24×24 viewBox with 1.75px architectural stroke weight.</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_ICONS.map((item) => (
              <div key={item.title} className="bento-card rounded-2xl p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border-subtle bg-obsidian">
                  <div dangerouslySetInnerHTML={{ __html: item.svg }} />
                </div>
                <h3 className="mt-4 font-display text-sm font-bold">{item.title}</h3>
                <p className="mt-0.5 text-xs text-secondary">{item.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Colors */}
        <section id="colors" className="scroll-mt-28 space-y-6">
          <Reveal>
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">03 // Obsidian Cyber-Minimalist</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">Color Tokens</h2>
            <p className="mt-2 text-sm text-secondary">The exact palette the site builds with: obsidian surfaces, one electric cyan accent, indigo/emeralds reserved for meaning.</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COLORS.map((c) => (
              <div key={c.token} className="bento-card overflow-hidden rounded-2xl">
                <div className="h-20 w-full border-b border-border-subtle" style={{ backgroundColor: c.hex }} />
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold">{c.name}</span>
                    <span className="font-mono text-xs text-accent">{c.hex}</span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-muted">{c.token}</p>
                  <p className="mt-1 text-xs text-secondary">{c.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section id="typography" className="scroll-mt-28 space-y-6">
          <Reveal>
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">04 // Type Scale</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">Typography System</h2>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="bento-card min-w-0 rounded-2xl p-6">
              <p className="font-mono text-[11px] font-bold tracking-widest text-accent">DISPLAY • PLUS JAKARTA SANS</p>
              <p className="mt-4 font-display text-4xl font-extrabold tracking-tight">Aa Bb Cc</p>
              <p className="mt-3 text-sm text-secondary">Weights 600, 700, 800 · Tight tracking <code className="font-mono text-xs">-0.03em</code> · Line-height <code className="font-mono text-xs">1.1</code></p>
            </div>
            <div className="bento-card min-w-0 rounded-2xl p-6">
              <p className="font-mono text-[11px] font-bold tracking-widest text-accent-indigo">BODY &amp; UI • INTER</p>
              <p className="mt-4 font-sans text-4xl font-medium">Aa Bb Cc</p>
              <p className="mt-3 text-sm text-secondary">Weights 400, 500, 600 · Clean legibility · Line-height <code className="font-mono text-xs">1.6</code></p>
            </div>
            <div className="bento-card min-w-0 rounded-2xl p-6">
              <p className="font-mono text-[11px] font-bold tracking-widest text-accent-emerald">MONO &amp; METRICS • JETBRAINS MONO</p>
              <p className="mt-4 font-mono text-3xl font-bold">&lt;5ms API</p>
              <p className="mt-3 text-sm text-secondary">Used for <code className="font-mono text-xs">$0.25/img</code>, <code className="font-mono text-xs">$490–$20,000</code>, and REA stream telemetry.</p>
            </div>
          </div>
        </section>

        {/* Collateral */}
        <section id="collateral" className="scroll-mt-28 space-y-6">
          <Reveal>
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-accent uppercase">05 // Real-World Application</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">Business Card &amp; Social Banner</h2>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="bento-card relative overflow-hidden rounded-2xl p-8 lg:col-span-5">
              <div className="flex items-start justify-between">
                <LogoMark size={52} />
                <span className="rounded-full border border-accent-emerald/40 bg-accent-emerald/10 px-2.5 py-1 font-mono text-[10px] text-accent-emerald">60-DAY WARRANTY</span>
              </div>
              <div className="mt-10">
                <h3 className="font-display text-2xl font-bold">Rakibul Hasan</h3>
                <p className="font-mono text-xs text-accent">Founder &amp; Lead Architect • Rhasan@dev</p>
                <div className="mt-5 space-y-1.5 font-mono text-xs text-secondary">
                  <p>rbkhan00009@gmail.com</p>
                  <p>+880 1774-471120 • Dhaka / Dinajpur, BD</p>
                  <p>github.com/rbkhan007</p>
                </div>
              </div>
            </div>
            <div className="bento-card relative flex flex-col justify-between overflow-hidden rounded-2xl p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-muted">OPEN GRAPH / LINKEDIN / X BANNER • 1200×630</span>
                <span className="rounded-md bg-accent-rust/15 px-2.5 py-1 font-mono text-[10px] text-accent-rust">&lt;5ms Rust + REA Core</span>
              </div>
              <div className="my-8 space-y-3">
                <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                  From <span className="text-accent">Pixel-Perfect Visuals</span> to Production AI, Rust &amp; REA Systems.
                </h3>
                <p className="max-w-xl text-sm text-secondary">
                  Next.js 16 • Rust/Axum • pgvector RAG • Three.js 3D • SEO/GEO/AEO • $0.25/img Studio
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="rounded-lg border border-border-subtle bg-elevated px-3 py-1.5">rhasan-dev-bd-com.vercel.app</span>
                <span className="rounded-lg border border-accent-emerald/30 bg-accent-emerald/10 px-3 py-1.5 text-accent-emerald">2 Months Free Maintenance</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
