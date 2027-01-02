import type { Metadata } from "next";
import Image from "next/image";
import {Monitor, Server, Database, GitBranch, 
  GraduationCap,
  Briefcase,
  Mail,
  MapPin,
  BadgeCheck,
  Clock,
  Globe,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/site";
import { GithubIcon, FacebookIcon } from "@/components/brand/BrandIcons";
import { Reveal, WordReveal } from "@/components/dynamic/DynamicLayouts";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import BentoPipeline, { type BentoStage } from "@/components/flow/BentoPipeline";

export const metadata: Metadata = {
  title: "About Rakibul Hasan, Founder (Rhasan@dev)",
  description: "Senior Full-Stack Architect Rakibul Hasan (Rhasan@dev) leads our engineering and retouching teams: fast execution, fixed pricing, 2 months free maintenance.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Rakibul Hasan (Rhasan@dev) | Founder of RhasanStudio",
    description:
      "Senior Full-Stack Developer, AI/RAG Systems Architect & Studio Lead. 20+ production apps delivered.",
    url: "/about",
  },
};

const TIMELINE = [
  {
    period: "Apr 2023 – Present",
    role: "Independent Full-Stack & AI Developer",
    org: "Freelance / Consultant",
    points: [
      "Delivered 20+ production-grade web and cross-platform desktop applications on Vercel and self-managed Linux servers",
      "Integrated 26+ AI models (DeepSeek, OpenAI, Gemini, Groq, Anthropic) with RAG pipelines on pgvector",
      "Flagships: OllamoMUI (#1 free local LLM proxy) and GradBridge (multi-user AI agent workspace)",
    ],
    accent: "border-accent",
    icon: "work",
  },
  {
    period: "Oct 2025 – Mar 2026",
    role: "Developer",
    org: "ClippingBD",
    points: [
      "Designed full-stack application modules and Python/FastAPI workflows",
      "Conducted code reviews and mentored junior engineers",
      "Managed CI/CD deployment pipelines",
    ],
    accent: "border-accent-emerald",
    icon: "work",
  },
  {
    period: "Apr 2023 – Mar 2024",
    role: "Full-Stack Software Developer",
    org: "CODERSOFT",
    points: [
      "Engineered Next.js and Python FastAPI systems with modular architectures",
      "Optimized database query execution for enterprise-grade data handling",
      "Built secure third-party API integrations",
    ],
    accent: "border-accent-indigo",
    icon: "work",
  },
  {
    period: "Enrolled, Class of 2027",
    role: "BSc in Computer Science & Engineering",
    org: "United International University (UIU), Dhaka",
    points: [
      "Focus on software engineering, AI systems and distributed architecture",
      "Open-source contributions across 20+ GitHub repositories",
    ],
    accent: "border-accent-rust",
    icon: "edu",
  },
  {
    period: "2020",
    role: "HSC, Science / Computer Science",
    org: "Amena-Baki Residential Model School & College",
    points: ["GPA 4.94 / 5.00", "SSC (Science) at Barabaul High School, GPA 5.00 / 5.00"],
    accent: "border-muted",
    icon: "edu",
  },
];

const SKILLS: { group: string; accent: string; items: string[] }[] = [
  {
    group: "Frontend & 3D",
    accent: "border-accent/50 text-accent",
    items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Three.js", "Framer Motion"],
  },
  {
    group: "Backend & Systems",
    accent: "border-accent-rust/50 text-accent-rust",
    items: ["Rust", "Python FastAPI", "Node.js", "PySide6 (Desktop)", "REST / GraphQL", "WebAssembly"],
  },
  {
    group: "Database & AI",
    accent: "border-accent-indigo/50 text-accent-indigo",
    items: ["Supabase", "PostgreSQL", "pgvector", "Prisma ORM", "RAG Pipelines", "Multi-LLM Routing"],
  },
  {
    group: "DevOps & Search",
    accent: "border-accent-emerald/50 text-accent-emerald",
    items: ["Docker", "Linux VPS", "Cloudflare DNS/WAF", "GitHub Actions CI/CD", "Technical SEO", "GEO / AEO"],
  },
];

const SKILL_GROUP_STAGES: BentoStage[] = [
  { icon: Monitor, title: "Frontend & 3D", text: "Interfaces and interactive scenes customers actually enjoy using.", points: ["Next.js 16", "Three.js / R3F"] },
  { icon: Server, title: "Backend & Systems", text: "Fast, typed services from API design to real-time events.", points: ["Rust + Axum", "Python FastAPI"] },
  { icon: Database, title: "Database & AI", text: "Data modeling, retrieval and grounded AI answers.", points: ["PostgreSQL + pgvector", "RAG Pipelines"] },
  { icon: GitBranch, title: "DevOps & Search", text: "Pipelines, infrastructure and being found.", points: ["Docker + CI/CD", "SEO / GEO / AEO"] },
];

export default function AboutPage() {
  return (
    <div className="bg-dot-grid">
      {/* Hero profile card */}
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <Reveal y={34} blur={16}>
        <div className="bento-card grid items-center gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative mx-auto w-full max-w-xs">
            <div
              aria-hidden
              className="absolute -inset-2.5 rounded-[26px] opacity-70 blur-2xl"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(6,182,212,0.28), rgba(99,102,241,0.15), transparent)",
              }}
            />
            <Image
              src="/images/opt/rakibul-hasan.webp"
              alt="Rakibul Hasan (Rhasan@dev), founder of RhasanStudio"
              width={480}
              height={480}
              sizes="(max-width: 640px) 80vw, 480px"
              priority
              className="relative rounded-3xl border border-accent/30 object-cover ring-4 ring-accent/15"
            />
          </div>

          <div>
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "About", href: "/about" },
              ]}
              className="mb-5"
            />
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
              / Founder &amp; Lead Architect
            </p>
            <h1 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.03em] text-primary sm:text-5xl">
              <WordReveal text="Rakibul Hasan" delay={0.2} />
            </h1>
            <p className="mt-2 font-mono text-sm text-accent">@Rhasan@dev</p>
            <p className="mt-4 text-[15px] leading-relaxed text-secondary">
              Senior Full-Stack Developer, AI/RAG Systems Architect &amp; Studio
              Lead. I build production-grade platforms end to end, PostgreSQL
              schema to last shader uniform, and every client works with me
              directly. No agency middlemen, no juniors, no handoffs.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Chirirbandar%2C%20Dinajpur%2C%20Bangladesh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3.5 py-2 text-[12.5px] text-secondary transition-colors hover:border-accent hover:text-accent"
              >
                <MapPin size={14} strokeWidth={1.75} className="text-accent" />
                Chirirbandar, Dinajpur 5240, BD
              </a>
              <span className="flex items-center gap-2 rounded-full border border-accent-emerald/30 bg-accent-emerald/10 px-3.5 py-2 font-mono text-[11px] text-accent-emerald">
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-emerald" />
                OPEN FOR AGENCY PROJECTS &amp; ENTERPRISE CONSULTING
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-xl bg-accent-solid px-4 py-2.5 text-[13px] font-semibold text-obsidian transition-all hover:bg-cyan-400"
              >
                <Mail size={15} strokeWidth={2} /> Email
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-elevated px-4 py-2.5 text-[13px] font-semibold text-primary transition-colors hover:border-accent-emerald/50 hover:text-accent-emerald"
              >
                <Clock size={15} strokeWidth={2} /> WhatsApp
              </a>
              <a
                href="https://github.com/rbkhan007"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-elevated px-4 py-2.5 text-[13px] font-semibold text-primary transition-colors hover:border-accent/50 hover:text-accent"
              >
                <GithubIcon size={15} /> GitHub, 20+ repos
              </a>
              <a
                href="https://www.facebook.com/rakibul.hassan.269825"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-elevated px-4 py-2.5 text-[13px] font-semibold text-primary transition-colors hover:border-accent-indigo/50 hover:text-accent-indigo"
              >
                <FacebookIcon size={15} /> Facebook
              </a>
            </div>
          </div>
        </div>
        </Reveal>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
          <WordReveal text="Career & education timeline" />
        </h2>
        <ol className="mt-10 space-y-0">
          {TIMELINE.map((t, i) => (
            <li key={`${t.role}-${i}`} className="relative flex gap-5 pb-10 last:pb-0 sm:gap-8">
              <Reveal className="flex flex-1 gap-5 sm:gap-8" delay={0.05} y={20} blur={8}>
              {/* Rail */}
              <div className="flex flex-col items-center">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${t.accent} bg-card`}
                >
                  {t.icon === "work" ? (
                    <Briefcase size={18} strokeWidth={1.75} />
                  ) : (
                    <GraduationCap size={18} strokeWidth={1.75} />
                  )}
                </span>
                {i < TIMELINE.length - 1 && (
                  <span aria-hidden className="mt-1 w-px flex-1 bg-border-subtle" />
                )}
              </div>
              <div className="bento-card flex-1 rounded-2xl p-5 sm:p-6">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
                  {t.period}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold tracking-[-0.02em] text-primary">
                  {t.role}
                </h3>
                <p className="mt-0.5 text-[13px] font-medium text-accent">{t.org}</p>
                <ul className="mt-3 space-y-1.5">
                  {t.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-secondary">
                      <BadgeCheck size={15} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent-emerald" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Location */}
      <section id="location" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Location
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Based in Chirirbandar, Dinajpur, working worldwide.
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="bento-card h-full rounded-2xl p-6">
              <ul className="space-y-4 text-[14px] leading-relaxed text-secondary">
                <li className="flex items-start gap-3">
                  <MapPin size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent" />
                  <span>
                    <span className="font-semibold text-primary">Chirirbandar, Dinajpur 5240</span>
                    <br />
                    Rangpur Division, Bangladesh
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Globe size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent" />
                  <span>
                    <span className="font-semibold text-primary">Remote-first, worldwide clients</span>
                    <br />
                    Coordinates: <span className="font-mono text-[13px]">25.6458° N, 88.7787° E</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent" />
                  <span>
                    <span className="font-semibold text-primary">Bangladesh Standard Time (UTC+6)</span>
                    <br />
                    Project updates and handovers sync to your timezone.
                  </span>
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Chirirbandar%2C%20Dinajpur%2C%20Bangladesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent-solid px-4 py-2.5 text-[13px] font-semibold text-obsidian transition-colors hover:bg-cyan-400"
                >
                  Open in Google Maps <ExternalLink size={15} strokeWidth={2} />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border-subtle px-4 py-2.5 text-[13px] font-semibold transition-colors hover:border-accent"
                >
                  <MessageCircle size={15} strokeWidth={2} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <iframe
              title="Map of Chirirbandar, Dinajpur, Bangladesh"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d813.721888899462!2d88.77865804722578!3d25.645829932592246!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fb555edeb749bf%3A0xfb095bfd38ad51a7!2sDevVortex%20Global%20(Bangladesh)!5e1!3m2!1sen!2sbd!4v1798209193317!5m2!1sen!2sbd"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full min-h-[320px] w-full rounded-2xl border border-border-subtle"
            />
          </Reveal>
        </div>
      </section>

      {/* Local service areas + sectors */}
      <section id="local-areas" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Local Service Areas
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Web developer in Chirirbandar, serving Dinajpur and beyond.
          </h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-secondary">
            Looking for a <span className="font-semibold text-primary">web developer in Chirirbandar</span> or a
            software company in Chirirbandar, Dinajpur? RhasanStudio (Rhasan@dev) is based in
            Chirirbandar 5240 and builds websites, business software and AI systems for local
            institutes, mills, traders, clinics and shops — with in-person consultations across
            the area and remote delivery worldwide.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap gap-2" aria-label="Areas served near Chirirbandar">
            {[
              "Chirirbandar Bazar",
              "Ranirbandar",
              "Ghughuratali",
              "Ambaria",
              "Punotti",
              "Fatejangpur",
              "Isabpur",
              "Nasratpur",
              "Saitara",
              "Abdulpur",
              "Alokdihi",
              "Tentulia",
              "Bhiail",
            ].map((area) => (
              <span
                key={area}
                className="rounded-full border border-border-subtle bg-elevated px-3.5 py-2 text-[12px] font-medium text-secondary"
              >
                {area}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm text-secondary">
            Also serving nearby hubs in person:{" "}
            <span className="font-semibold text-primary">Parbatipur · Dinajpur Sadar · Khansama · Saidpur</span>{" "}
            (10–25 km), plus remote clients worldwide.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Schools, colleges & madrasahs",
              body: "School management software, madrasah website and result portals, and college admission websites for institutes in Chirirbandar and Ranirbandar.",
            },
            {
              title: "Rice mills, traders & dealers",
              body: "Rice mill accounting and inventory software, POS systems for shops and dealers, and dealer management software across Dinajpur.",
            },
            {
              title: "Clinics, pharmacies & diagnostics",
              body: "Diagnostic center software, pharmacy POS, and clinic websites with appointment and report workflows.",
            },
            {
              title: "Shops, showrooms & F-commerce",
              body: "E-commerce websites, Facebook shop and product catalogue setup, and product photo editing (clipping paths, background removal) for local sellers.",
            },
            {
              title: "NGOs & coaching centers",
              body: "NGO websites with programme listings, and coaching center management software for admissions, fees and results.",
            },
          ].map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="bento-card h-full rounded-2xl p-5">
                <p className="font-mono text-[11px] font-bold tracking-widest text-accent">
                  0{i + 1}
                </p>
                <h3 className="mt-2 font-display text-base font-bold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{s.body}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.3}>
            <div className="bento-card flex h-full flex-col justify-between rounded-2xl p-5">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-widest text-accent">06</p>
                <h3 className="mt-2 font-display text-base font-bold text-primary">Your business, your system</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  Tell us the workflow slowing you down in Chirirbandar or Ranirbandar — we scope a fixed-price
                  build (from $490) and ship it with 2 months free maintenance.
                </p>
              </div>
              <a
                href="/services#quote"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-primary"
              >
                Get a free quote
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p lang="bn" className="mt-8 text-sm leading-relaxed text-muted">
            বাংলায় খুঁজুন: চিরিরবন্দর ওয়েব ডেভেলপার · চিরিরবন্দর সফটওয়্যার কোম্পানি · রাণীরবন্দর ওয়েবসাইট ডিজাইন ·
            দিনাজপুর চিরিরবন্দর আইটি ফার্ম · ওয়েবসাইট তৈরি চিরিরবন্দর দিনাজপুর
          </p>
        </Reveal>
        <div className="mt-8 space-y-3">
          <Reveal>
            <details className="group rounded-xl border border-border-subtle bg-elevated/60 px-5 py-4 open:border-accent/50">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-primary marker:hidden [&::-webkit-details-marker]:hidden">
                Do you offer in-person website and software consultation in Chirirbandar and Ranirbandar?
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                Yes — RhasanStudio is based in Chirirbandar, Dinajpur 5240, and provides direct in-person
                consultations across Chirirbandar, Ranirbandar, Parbatipur and Dinajpur Sadar, as well as
                remote service worldwide.
              </p>
            </details>
          </Reveal>
          <Reveal delay={0.05}>
            <details className="group rounded-xl border border-border-subtle bg-elevated/60 px-5 py-4 open:border-accent/50">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-primary marker:hidden [&::-webkit-details-marker]:hidden">
                Which areas do you serve in person around Dinajpur?
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                Chirirbandar unions and bazars (Ranirbandar, Chirirbandar Bazar, Ghughuratali, Ambaria,
                Punotti, Fatejangpur, Isabpur, Nasratpur, Saitara, Abdulpur, Alokdihi, Tentulia, Bhiail)
                plus Parbatipur, Dinajpur Sadar, Khansama and Saidpur (10–25 km). Everything else is
                delivered remotely, worldwide.
              </p>
            </details>
          </Reveal>
          <Reveal delay={0.1}>
            <details className="group rounded-xl border border-border-subtle bg-elevated/60 px-5 py-4 open:border-accent/50">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-primary marker:hidden [&::-webkit-details-marker]:hidden">
                What do local businesses usually start with?
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                Most start with a fixed-price website or landing page from $490 (3–5 days, domain, hosting
                and full SEO included), then add the system behind it — inventory/POS, admissions, fees,
                or a customer pipeline — scoped in the free quote calculator.
              </p>
            </details>
          </Reveal>
        </div>
      </section>

      {/* Local + global delivery desks */}
      <section className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 sm:px-6" aria-labelledby="delivery-desks-heading">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Two Desks, One Architect
          </p>
          <h2 id="delivery-desks-heading" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            In-person in North Bengal. Remote everywhere else.
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="bento-card h-full rounded-2xl p-6">
              <p className="font-mono text-[11px] font-bold tracking-widest text-accent">01 // North Bengal Desk</p>
              <h3 className="mt-2 font-display text-lg font-bold text-primary">In-person consultations, local invoicing</h3>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                Direct on-site consultations across Chirirbandar, Ranirbandar, Parbatipur,
                Dinajpur Sadar, Fulbari, Birampur, Saidpur and Rangpur — for schools, clinics,
                mills, showrooms and local businesses that want a face-to-face review before
                committing. Bangladeshi clients are invoiced in BDT via bKash or bank transfer,
                with the same fixed-price certainty as every other engagement.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="bento-card h-full rounded-2xl p-6">
              <p className="font-mono text-[11px] font-bold tracking-widest text-accent">02 // Global Remote Desk</p>
              <h3 className="mt-2 font-display text-lg font-bold text-primary">Async delivery for US, UK, EU &amp; GCC teams</h3>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                Founders and CTOs abroad get async daily updates, scheduled calls overlapping
                US / UK / EU / UAE time zones, Stripe USD invoicing, and 100% Git repository
                handover — you work directly with the lead architect, never a handoff chain.
                Bangla and English support for Bangladeshi clients; English-first for global ones.
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <p lang="bn" className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
            উত্তরবঙ্গে সরাসরি এসে সাক্ষাৎ ও পরামর্শ নিতে পারেন — চিরিরবন্দর, রাণীরবন্দর, পার্বতীপুর,
            দিনাজপুর সদর, সৈয়দপুর ও রংপুর এলাকায়। দেশের অন্যান্য অঞ্চল ও বিদেশি ক্লায়েন্টদের জন্য
            অনলাইন ডেলিভারি (বিকাশ/ব্যাংক/স্ট্রাইপ পেমেন্ট)।
          </p>
        </Reveal>
      </section>

      {/* Skills matrix */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
          Complete technical matrix
        </h2>

        {/* Founder capability graph: n8n-style node map */}
        <div className="mt-8">
          <BentoPipeline layout="grid2" stages={SKILL_GROUP_STAGES} />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {SKILLS.map((s) => (
            <Reveal key={s.group} y={20} blur={8}>
              <div className="bento-card h-full rounded-2xl p-6">
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
                {s.group}
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span
                    key={item}
                    className={`rounded-lg border bg-elevated px-3 py-1.5 font-mono text-[12px] ${s.accent}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 rounded-2xl border border-accent/30 bg-accent/[0.06] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <h3 className="font-display text-xl font-bold text-primary">
              Work directly with the architect.
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-secondary">
              Fixed prices, full code ownership, 60-day free maintenance, from a
              $490 landing page to a $20,000 Rust ecosystem.
            </p>
          </div>
          <a
            href="/services#quote"
            className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-xl bg-accent-solid px-5 py-3 text-sm font-semibold text-obsidian transition-all hover:bg-cyan-400 hover:shadow-[0_0_28px_-6px_rgba(6,182,212,0.65)] sm:mt-0"
          >
            Scope your project
          </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
