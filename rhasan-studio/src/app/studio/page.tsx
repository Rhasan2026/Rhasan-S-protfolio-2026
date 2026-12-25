import type { Metadata } from "next";
import { PageHero } from "@/components/dynamic/DynamicLayouts";
import { Reveal } from "@/components/dynamic/DynamicLayouts";
import { StudioIcon } from "@/components/brand/ServiceIcons";
import { Check, Clock, ShieldCheck } from "lucide-react";
import ServiceGallery from "@/components/studio/ServiceGallery";
import StudioEstimator from "@/components/studio/StudioEstimator";
import FreeTrialForm from "@/components/studio/FreeTrialForm";
import FinalCta from "@/components/ui/FinalCta";
import RetouchPipelineBento from "@/components/flow/RetouchPipelineBento";

export const metadata: Metadata = {
  title: "Pro Image Post-Production Studio — $0.25/image + Free Trial",
  description:
    "Hand-drawn clipping paths from $0.25/image, multi-layer color correction $0.50, ghost mannequin $0.85 and high-end jewelry masking $1.50. Get 3 images edited free in 6 hours — e-commerce retouching at studio scale.",
  alternates: { canonical: "/studio" },
  openGraph: {
    title: "RhasanStudio — Pro Image Post-Production from $0.25/image",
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
    note: "100% hand-drawn bezier paths — zero auto-select, pixel-perfect edges.",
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
  "Raw file confidentiality — deleted from our storage on request",
  "Free revisions until the marketplace approves",
  "Bulk capacity: 2,000+ images/day at peak season",
];

export default function StudioPage() {
  return (
    <div className="bg-dot-grid">
      <PageHero
        eyebrow="/ Pro Image Post-Production Studio"
        title="Pixel-perfect visuals,"
        accentTitle="at e-commerce scale."
        description="The same pipeline behind ClippingBD's enterprise workflow — manual hand-drawn clipping paths, ghost mannequin, and studio retouching, with automated Python FastAPI delivery for catalogs of any size."
        badges={
          <>
            <span className="flex items-center gap-2 rounded-full border border-border-subtle bg-elevated px-3.5 py-2 font-mono text-[12px] text-accent">
              <StudioIcon size={16} /> FROM $0.25 / IMAGE
            </span>
            <span className="flex items-center gap-2 rounded-full border border-accent-emerald/30 bg-accent-emerald/10 px-3.5 py-2 font-mono text-[12px] text-accent-emerald">
              <Clock size={14} strokeWidth={2} /> FREE TRIAL — 6H DELIVERY
            </span>
          </>
        }
      />

      {/* Service Gallery — Specialized Mastery */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Specialized Mastery
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Every niche. One precision standard.
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            From diamond-level jewelry masking to apparel ghost mannequin workflows —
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

      {/* Live retouch pipeline — n8n-style node graph */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / The Retouch Pipeline, Live
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-primary">
            Watch a batch travel the line.
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary">
            The cyan pulse shows exactly where your images are right now — from
            raw upload to marketplace-ready delivery. Drag nodes to rearrange,
            or wire your own hand-offs between the dots.
          </p>
        </Reveal>
        <Reveal delay={0.25} className="mt-10">
          <RetouchPipelineBento />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-3 text-center font-mono text-[11px] text-muted">
            LIVE PIPELINE · PROCESSING PULSE CYCLES EVERY 2.2S · DRAG &amp; REWIRE
          </p>
        </Reveal>
      </section>

      {/* Volume estimator */}
      <section id="estimator" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-12 sm:px-6">
        <Reveal>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            / Volume Estimator
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.02em] text-primary">
            Price your catalog in 10 seconds.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-secondary">
            Pick a service and set your monthly volume — volume discounts apply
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
                Volume discounts from 500 images/month — ask for the agency rate card.
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <FreeTrialForm />
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
