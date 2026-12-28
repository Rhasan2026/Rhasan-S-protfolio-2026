import type { Metadata } from "next";
import { PageHero } from "@/components/dynamic/DynamicLayouts";
import { Reveal } from "@/components/dynamic/DynamicLayouts";
import { StudioIcon } from "@/components/brand/ServiceIcons";
import { Upload, Scan, PenTool, BadgeCheck, Package, Palette, Check, X, Clock, ShieldCheck } from "lucide-react";
import ServiceGallery from "@/components/studio/ServiceGallery";
import StudioEstimator from "@/components/studio/StudioEstimator";
import FreeTrialForm from "@/components/studio/FreeTrialForm";
import BentoPipeline, { type BentoStage } from "@/components/flow/BentoPipeline";

export const metadata: Metadata = {
  title: "Clipping Path & Photo Retouching | $0.25/image",
  description: "Hand-drawn clipping paths, ghost mannequin, jewelry retouching and bulk background removal for Amazon & Shopify brands. Free trial edit today.",
  alternates: { canonical: "/studio" },
  openGraph: {
    title: "RhasanStudio | Pro Image Post-Production from $0.25/image",
    description:
      "Hand-drawn clipping paths, ghost mannequin, jewelry masking. 3 free trial images delivered in 6 hours.",
    url: "/studio",
  },
};

const PRICING = [
  {
    service: "Hand-Drawn Clipping Path & Background Removal",
    price: "$0.25",
    unit: "/ image",
    turnaround: "24h",
    note: "100% hand-drawn bezier paths, zero auto-select, pixel-perfect edges.",
  },
  {
    service: "Multi-Layer Color Correction & Product Retouching",
    price: "$0.50",
    unit: "/ image",
    turnaround: "24–48h",
    note: "White balance, exposure, dust & scratch removal, Amazon-ready output.",
  },
  {
    service: "Ghost Mannequin / Neck Joint",
    price: "$0.85",
    unit: "/ image",
    turnaround: "24–48h",
    note: "Natural neck joints and symmetric hollow effects for apparel catalogs.",
  },
  {
    service: "High-End Jewelry & Complex Hair Masking",
    price: "$1.50",
    unit: "/ image",
    turnaround: "48h",
    note: "Alpha-channel masking for reflective jewelry, fur, hair and flyaways.",
  },
];

const GUARANTEES = [
  "Dedicated senior retoucher + QA pass on every file",
  "Raw file confidentiality, deleted from our storage on request",
  "Free revisions until the marketplace approves",
  "Bulk capacity: 2,000+ images/day at peak season",
];

const RETOUCH_STAGES: BentoStage[] = [
  { icon: Upload, title: "Raw Upload", wide: true, text: "Send originals by SFTP, API or Drive drop. Files are preserved untouched and logged per batch.", output: "SFTP · API · Drive drop" },
  { icon: Scan, title: "AI Pre-Mask", text: "Segmentation draft in about 40ms per image to guide the hand work that follows.", output: "Segmentation draft · ~40ms/img" },
  { icon: PenTool, title: "Hand Clipping Path", text: "100% hand-drawn bezier paths. No auto-select, no halos, no jagged edges.", output: "100% bezier · No auto-select" },
  { icon: Palette, title: "Color Grade", text: "White balance, retouch and dust cleanup applied to every frame.", output: "White balance · Retouch · Dust" },
  { icon: BadgeCheck, title: "QA Pass", text: "A senior retoucher inspects every image and signs off before export.", output: "Senior retoucher sign-off" },
  { icon: Package, title: "Delivery", wide: true, text: "Marketplace-ready files in any format your catalog needs, named and sorted to your spec.", output: "Marketplace-ready · Any format" },
];

export default function StudioPage() {
  return (
    <div className="bg-dot-grid">
      <PageHero
        eyebrow="/ Pro Image Post-Production Studio"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Studio", href: "/studio" },
        ]}
        title="Pixel-perfect visuals,"
        accentTitle="at e-commerce scale."
        description="The same pipeline behind ClippingBD's enterprise workflow, manual hand-drawn clipping paths, ghost mannequin, and studio retouching, with automated Python FastAPI delivery for catalogs of any size."
        badges={
          <>
            <span className="flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3.5 py-2 font-mono text-[12px] text-accent">
              <StudioIcon size={16} /> FROM $0.25 / IMAGE
            </span>
            <span className="flex items-center gap-2 rounded-full border border-accent-emerald/30 bg-accent-emerald/10 px-3.5 py-2 font-mono text-[12px] text-accent-emerald">
              <Clock size={14} strokeWidth={2} /> FREE TRIAL, 6H DELIVERY
            </span>
          </>
        }
      />

      {/* Service Gallery: Specialized Mastery */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Specialized Mastery
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Every niche. One precision standard.
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            From diamond-level jewelry masking to apparel ghost mannequin workflows, 
            switch categories to see the exact before/after our senior retouchers deliver
            for your vertical. Hand-drawn paths. Zero auto-select. Marketplace-ready.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-8">
          <ServiceGallery />
        </Reveal>

        {/* Transparent pricing */}
        <Reveal delay={0.25} className="mt-12">
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Transparent Pricing
          </p>
          <div className="mt-6 space-y-3">
{PRICING.map((p, i) => (
              <Reveal key={p.service} delay={i * 0.08}>
                <div className="bento-card rounded-2xl p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[13.5px] font-semibold leading-snug text-primary">{p.service}</h3>
                    <p className="shrink-0 font-mono text-lg font-bold text-accent">
                      {p.price}
                      <span className="text-[11px] font-normal text-muted">{p.unit}</span>
                    </p>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-secondary">{p.note}</p>
                  <p className="mt-2 font-mono text-[11px] text-muted">TURNAROUND · {p.turnaround}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Live retouch pipeline: n8n-style node graph */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / The Retouch Pipeline, Live
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Watch a batch travel the line.
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            Every batch travels the same six stations, from raw upload to
            marketplace-ready delivery. Hand-drawn paths at the core, senior
            sign-off before anything ships.
          </p>
        </Reveal>
        <BentoPipeline layout="pipeline4" stages={RETOUCH_STAGES} />
      </section>

      {/* Volume estimator */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="bulk-heading">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Bulk Retouching
          </p>
          <h2 id="bulk-heading" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Outsourced clipping paths for global e-commerce brands.
          </h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-secondary">
            Shopify, Amazon and WooCommerce sellers outsource bulk product photo editing to our
            Bangladesh studio for hand-drawn quality at $0.25/image — with a free trial edit to
            prove it before you commit.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Hand-drawn clipping paths",
              body: "Pixel-accurate paths drawn by hand for complex products, jewelry and apparel — Amazon-ready background removal included.",
            },
            {
              title: "Ghost mannequin",
              body: "Invisible-mannequin editing for apparel brands that need structured, high-volume catalogs fast.",
            },
            {
              title: "Jewelry retouching",
              body: "Metal shine, stone sparkle and color correction for jewelry and luxury product shoots.",
            },
            {
              title: "High-volume catalogs",
              body: "Bulk background removal and image cleanup for stores shipping hundreds of SKUs a week, worldwide.",
            },
          ].map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="bento-card h-full rounded-2xl p-5">
                <p className="font-mono text-[11px] font-bold tracking-widest text-accent">0{i + 1}</p>
                <h3 className="mt-2 font-display text-base font-bold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="cutout-compare-heading">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Compare
          </p>
          <h2 id="cutout-compare-heading" className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Hand-drawn clipping paths vs automated AI cutouts.
          </h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-secondary">
            AI cutouts are instant for simple products on clean backgrounds. Hand-drawn paths are
            what hero SKUs, apparel and jewelry actually need — every anchor placed where the edge
            really is, checked by a human before delivery.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="bento-card h-full rounded-2xl p-6 ring-1 ring-accent/25">
              <h3 className="font-display text-base font-bold text-primary">Hand-drawn paths (our studio standard)</h3>
              <ul className="mt-4 space-y-2.5">
                {[
                  "Pixel-accurate around hair, fur, glass and jewelry edges",
                  "Ghost mannequin neck joints shaped by hand",
                  "Human QC on every image before delivery",
                  "From $0.25/image with a free 3-image trial",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm leading-relaxed text-secondary">
                    <Check size={15} strokeWidth={2.4} className="mt-0.5 shrink-0 text-accent-emerald" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="bento-card h-full rounded-2xl p-6">
              <h3 className="font-display text-base font-bold text-primary">Automated AI cutouts</h3>
              <ul className="mt-4 space-y-2.5">
                {[
                  "Instant and cheap for simple products, clean backgrounds",
                  "Edge halos and eroded detail on hair, fur and reflective items",
                  "No human QC — you find the mistakes in production",
                  "Fine for drafts; risky for catalogs customers zoom into",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm leading-relaxed text-secondary">
                    <X size={15} strokeWidth={2.4} className="mt-0.5 shrink-0 text-accent-rust" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-secondary">
            Bulk catalogs get the best of both: automated pre-cuts where they are safe,
            hand-finished paths where the edge shows.{" "}
            <a href="#trial-form" className="font-semibold text-accent underline underline-offset-4 transition-colors hover:text-primary">
              Prove it on your own products — 3 images free
            </a>
            .
          </p>
        </Reveal>
      </section>

      <section id="estimator" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-12 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Volume Estimator
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.02em] text-primary">
            Price your catalog in 10 seconds.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-secondary">
            Pick a service and set your monthly volume, volume discounts apply
            automatically (5% from 100, 10% from 500, up to 20% from 2,000
            images/month).
          </p>
        </Reveal>
        <Reveal delay={0.2} className="mt-8">
          <StudioEstimator />
        </Reveal>
      </section>

      {/* Guarantees + trial form */}
      <section className="mx-auto max-w-6xl px-4 pb-6 pt-6 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-primary">
              Studio guarantees.
            </h2>
            <ul className="mt-5 space-y-3">
              {GUARANTEES.map((g) => (
                <li key={g} className="flex items-start gap-2.5 text-sm leading-relaxed text-secondary">
                  <Check size={17} strokeWidth={2.2} className="mt-0.5 shrink-0 text-accent-emerald" />
                  {g}
                </li>
              ))}
              <li className="flex items-start gap-2.5 text-sm leading-relaxed text-secondary">
                <ShieldCheck size={17} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent-emerald" />
                Volume discounts from 500 images/month, ask for the agency rate card.
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <FreeTrialForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
