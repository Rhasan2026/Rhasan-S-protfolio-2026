"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calculator, CalendarClock, Percent } from "lucide-react";

const SERVICES = [
  { id: "clipping", label: "Hand-Drawn Clipping Path", unit: 0.25, turnaround: "24h" },
  { id: "retouching", label: "Color Correction & Retouching", unit: 0.5, turnaround: "24–48h" },
  { id: "ghost", label: "Ghost Mannequin / Neck Joint", unit: 0.85, turnaround: "24–48h" },
  { id: "jewelry", label: "High-End Jewelry & Hair Masking", unit: 1.5, turnaround: "48h" },
] as const;

const VOLUME_TIERS = [
  { min: 1, max: 99, discount: 0 },
  { min: 100, max: 499, discount: 0.05 },
  { min: 500, max: 1999, discount: 0.1 },
  { min: 2000, max: 100000, discount: 0.2 },
] as const;

function tierFor(volume: number) {
  return VOLUME_TIERS.find((t) => volume >= t.min && volume <= t.max) ?? VOLUME_TIERS[0];
}

function money(n: number) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function StudioEstimator() {
  const [serviceId, setServiceId] = useState<string>(SERVICES[0].id);
  const [volume, setVolume] = useState(500);

  const service = SERVICES.find((s) => s.id === serviceId)!;
  const tier = tierFor(volume);

  const { total, effective, saved } = useMemo(() => {
    const gross = service.unit * volume;
    const total = Math.round(gross * (1 - tier.discount) * 100) / 100;
    const effective = volume > 0 ? Math.round((total / volume) * 100) / 100 : 0;
    const saved = Math.round((gross - total) * 100) / 100;
    return { total, effective, saved };
  }, [service, volume, tier.discount]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      {/* Controls */}
      <div className="bento-card rounded-2xl p-6">
        <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
          <Calculator size={14} strokeWidth={1.75} /> Instant studio estimate
        </p>

        <fieldset className="mt-5">
          <legend className="text-[13px] font-semibold text-primary">1 · Service</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {SERVICES.map((s) => {
              const active = s.id === serviceId;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setServiceId(s.id)}
                  className={`rounded-xl border px-4 py-3 text-left text-[13px] font-medium transition-all duration-200 ${
                    active
                      ? "border-accent/60 bg-accent/[0.08] text-primary"
                      : "border-border-subtle bg-card text-secondary hover:border-white/20"
                  }`}
                >
                  {s.label}
                  <span className={`mt-1 block font-mono text-[11px] ${active ? "text-accent" : "text-muted"}`}>
                    ${s.unit.toFixed(2)} / image
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="text-[13px] font-semibold text-primary">2 · Monthly volume</legend>
          <div className="mt-3 flex items-center gap-4">
            <input
              type="range"
              min={10}
              max={5000}
              step={10}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Monthly image volume"
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-elevated accent-cyan-400"
            />
            <span className="shrink-0 rounded-lg border border-border-subtle bg-elevated px-3 py-1.5 font-mono text-[12.5px] text-primary">
              {volume.toLocaleString("en-US")} imgs
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-muted">
            <span>1–99 → list price</span>
            <span>100–499 → −5%</span>
            <span className="text-accent">500–1,999 → −10%</span>
            <span className="text-accent">2,000+ → −20%</span>
          </div>
        </fieldset>
      </div>

      {/* Live summary */}
      <div className="bento-card rounded-2xl p-6">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
          Live quote
        </p>
        <motion.p
          key={total}
          initial={{ opacity: 0.4, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 font-mono text-4xl font-bold text-primary"
        >
          {money(total)}
        </motion.p>
        <p className="mt-1 text-xs text-muted">
          {volume.toLocaleString("en-US")} × {service.label.toLowerCase()}
          {tier.discount > 0 ? ` · ${Math.round(tier.discount * 100)}% volume discount applied` : " · list price"}
        </p>

        <div className="mt-5 space-y-2 border-t border-border-subtle pt-4 text-sm">
          <p className="flex justify-between text-secondary">
            <span>Effective rate</span>
            <span className="font-mono text-primary">
              {money(effective)} / image
            </span>
          </p>
          {saved > 0 && (
            <p className="flex justify-between text-secondary">
              <span className="flex items-center gap-1.5">
                <Percent size={13} strokeWidth={1.75} /> You save vs list
              </span>
              <span className="font-mono text-accent-emerald">−{money(saved)}</span>
            </p>
          )}
          <p className="flex items-center justify-between text-secondary">
            <span className="flex items-center gap-2">
              <CalendarClock size={15} strokeWidth={1.75} /> Turnaround
            </span>
            <span className="font-mono font-bold text-primary">{service.turnaround}</span>
          </p>
        </div>

        <p className="mt-5 rounded-xl border border-accent/25 bg-accent/[0.07] px-3.5 py-3 text-xs leading-relaxed text-secondary">
          Estimate only — confirm the final fixed quote with the{" "}
          <span className="font-semibold text-primary">3-image free trial</span>, then we lock
          your monthly rate card.
        </p>
      </div>
    </div>
  );
}
