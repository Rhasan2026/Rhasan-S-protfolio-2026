"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator,
  Download,
  ChevronRight,
  FileText,
  Clock,
  ShieldCheck,
  X,
  CheckCircle2
} from "lucide-react";

const SERVICES = [
  { id: "clipping", label: "Hand-Drawn Clipping Path", unit: 0.25, turnaround: "24h" },
  { id: "retouching", label: "Color Correction & Retouching", unit: 0.5, turnaround: "24–48h" },
  { id: "ghost", label: "Ghost Mannequin / Neck Joint", unit: 0.85, turnaround: "24–48h" },
  { id: "jewelry", label: "High-End Jewelry & Hair Masking", unit: 1.5, turnaround: "48h" },
] as const;

const VOLUME_TIERS = [
  { min: 1, max: 99, discount: 0, label: "Retail" },
  { min: 100, max: 499, discount: 0.05, label: "Studio" },
  { min: 500, max: 1999, discount: 0.1, label: "Catalog" },
  { min: 2000, max: 100000, discount: 0.2, label: "Enterprise" },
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
  const [showExportUI, setShowExportUI] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const service = SERVICES.find((s) => s.id === serviceId)!;
  const tier = tierFor(volume);

  const { total, effective, saved, gross } = useMemo(() => {
    const gross = service.unit * volume;
    const total = Math.round(gross * (1 - tier.discount) * 100) / 100;
    const effective = volume > 0 ? Math.round((total / volume) * 100) / 100 : 0;
    const saved = Math.round((gross - total) * 100) / 100;
    return { total, effective, saved, gross };
  }, [service, volume, tier.discount]);

  const handleExport = () => {
    setIsExporting(true);
    // Simulate generation delay
    setTimeout(() => {
      setIsExporting(false);
      alert("Proposal generated! In a real app, this would download a branded PDF quote.");
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Controls */}
        <div className="bento-card relative overflow-hidden rounded-2xl p-6">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Calculator size={80} />
          </div>

          <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
            <Calculator size={14} strokeWidth={2} /> Project Architect
          </p>

          <fieldset className="mt-6">
            <div className="flex items-center justify-between">
              <legend className="text-[14px] font-bold tracking-tight text-primary">01 · SELECT SERVICE</legend>
              <span className="font-mono text-[11px] text-muted">{service.turnaround} EST. DELIVERY</span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((s) => {
                const active = s.id === serviceId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setServiceId(s.id)}
                    className={`group relative rounded-xl border p-4 text-left transition-all duration-300 ${
                      active
                        ? "border-accent/50 bg-accent/[0.06] shadow-[0_0_20px_-10px_rgba(6,182,212,0.3)]"
                        : "border-border-subtle bg-elevated/40 text-secondary hover:border-accent/30 hover:bg-elevated/60"
                    }`}
                  >
                    <div className="flex flex-col gap-1">
                      <span className={`text-[13px] font-bold leading-tight ${active ? "text-primary" : "text-secondary"}`}>
                        {s.label}
                      </span>
                      <span className={`font-mono text-[11px] ${active ? "text-accent" : "text-muted"}`}>
                        ${s.unit.toFixed(2)} <span className="text-[9px] opacity-70">UNIT</span>
                      </span>
                    </div>
                    {active && (
                      <motion.div
                        layoutId="active-indicator"
                        className="absolute top-3 right-3 text-accent"
                      >
                        <CheckCircle2 size={16} />
                      </motion.div>
                    )}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <div className="flex items-end justify-between">
              <legend className="text-[14px] font-bold tracking-tight text-primary">02 · SCALE VOLUME</legend>
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-xl font-bold text-primary">{volume.toLocaleString("en-US")}</span>
                <span className="font-mono text-[11px] text-muted">IMAGES / MO</span>
              </div>
            </div>

            <div className="mt-5 px-1">
              <div className="relative mb-6 h-6 w-full">
                {/* Visual tier marks */}
                <div className="absolute top-0 bottom-0 left-0 w-full flex justify-between px-1 pointer-events-none">
                  {VOLUME_TIERS.map((t, i) => (
                    <div key={t.min} className="flex flex-col items-center">
                      <div className={`h-1.5 w-px ${volume >= t.min ? 'bg-accent/40' : 'bg-border-subtle'}`} />
                      {i > 0 && <span className="mt-2 font-mono text-[8px] text-muted">{t.min}</span>}
                    </div>
                  ))}
                </div>

                <input
                  type="range"
                  min={10}
                  max={5000}
                  step={10}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  aria-label="Monthly image volume"
                  className="absolute inset-0 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-elevated/80 accent-cyan-400"
                />
              </div>

              <div className="grid grid-cols-4 gap-1">
                {VOLUME_TIERS.map((t) => {
                  const isActive = volume >= t.min && volume <= t.max;
                  return (
                    <div
                      key={t.min}
                      className={`flex flex-col rounded-lg border p-2 text-center transition-colors ${
                        isActive
                          ? "border-accent/30 bg-accent/5"
                          : "border-transparent"
                      }`}
                    >
                      <span className={`text-[9px] font-bold uppercase tracking-wider ${isActive ? "text-accent" : "text-muted"}`}>
                        {t.label}
                      </span>
                      <span className={`mt-0.5 font-mono text-[10px] ${isActive ? "text-primary" : "text-muted/60"}`}>
                        {t.discount === 0 ? "LIST" : `-${Math.round(t.discount * 100)}%`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </fieldset>
        </div>

        {/* Live summary / Quote Export */}
        <div className="bento-card flex flex-col justify-between overflow-hidden rounded-2xl p-6">
          <div>
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">
                Studio Quote Proposal
              </p>
              <div className="flex items-center gap-2 rounded-full border border-accent-emerald/20 bg-accent-emerald/10 px-2 py-0.5 font-mono text-[10px] text-accent-emerald">
                <ShieldCheck size={10} /> VERIFIED RATE
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-baseline gap-3">
                <motion.p
                  key={total}
                  initial={{ opacity: 0.4, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-mono text-5xl font-extrabold tracking-tighter text-primary"
                >
                  {money(total)}
                </motion.p>
                <span className="font-mono text-xs text-muted">/ MONTHLY</span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between rounded-xl bg-elevated/30 p-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-accent/10 p-2 text-accent">
                      <Clock size={16} />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-primary uppercase tracking-wide">Effective Unit Rate</p>
                      <p className="font-mono text-lg font-bold text-accent">{money(effective)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-medium text-muted uppercase tracking-wide">Savings</p>
                    <p className="font-mono text-sm font-bold text-accent-emerald">
                      {saved > 0 ? `-${money(saved)}` : "$0.00"}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 px-1">
                  <div className="flex justify-between text-[12px]">
                    <span className="text-secondary">Gross Total (List Price)</span>
                    <span className="font-mono text-muted">{money(gross)}</span>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-secondary">Volume Efficiency Discount</span>
                    <span className="font-mono text-accent-emerald">
                      {tier.discount > 0 ? `${(tier.discount * 100).toFixed(0)}% OFF` : "0%"}
                    </span>
                  </div>
                  <div className="h-px bg-border-subtle/50 my-2" />
                  <div className="flex justify-between text-[13px] font-bold">
                    <span className="text-primary">Net Payable</span>
                    <span className="font-mono text-primary">{money(total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <button
              onClick={() => setShowExportUI(true)}
              className="flex w-full items-center justify-between rounded-xl bg-primary px-5 py-4 text-sm font-bold text-obsidian transition-transform active:scale-[0.98]"
            >
              GENERATE PROPOSAL
              <ChevronRight size={18} />
            </button>
            <p className="text-center font-mono text-[10px] text-muted">
              ESTIMATE SUBJECT TO RAW QUALITY AUDIT · VALID FOR 30 DAYS
            </p>
          </div>
        </div>
      </div>

      {/* Export UI Overlay */}
      <AnimatePresence>
        {showExportUI && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="rounded-2xl border border-border-subtle bg-elevated p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="flex items-center gap-2 text-xl font-bold text-primary">
                  <FileText className="text-accent" /> Ready to Scale?
                </h3>
                <p className="mt-2 text-sm text-secondary">
                  Your custom {tier.label}-tier rate card is ready. Download the proposal
                  or start your free trial to lock in this rate.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowExportUI(false)}
                aria-label="Close export panel"
                className="rounded-lg p-2 text-muted hover:bg-white/5 hover:text-primary"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <button
                onClick={handleExport}
                disabled={isExporting}
                className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-border-subtle bg-card/50 p-6 transition-all hover:border-accent/40 hover:bg-accent/5"
              >
                <div className="rounded-full bg-accent/10 p-4 text-accent group-hover:scale-110 transition-transform">
                  <Download size={24} />
                </div>
                <div className="text-center">
                  <p className="text-[13px] font-bold text-primary">Download PDF Quote</p>
                  <p className="text-[11px] text-muted">Branded PDF with terms</p>
                </div>
              </button>

              <button
                onClick={() => {
                  setShowExportUI(false);
                  document.getElementById('trial-form')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-accent-emerald/30 bg-accent-emerald/5 p-6 transition-all hover:border-accent-emerald/50 hover:bg-accent-emerald/10"
              >
                <div className="rounded-full bg-accent-emerald/10 p-4 text-accent-emerald group-hover:scale-110 transition-transform">
                  <Clock size={24} />
                </div>
                <div className="text-center">
                  <p className="text-[13px] font-bold text-primary">Start Free Trial</p>
                  <p className="text-[11px] text-muted">Test quality before commit</p>
                </div>
              </button>
            </div>

            {isExporting && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center rounded-2xl bg-elevated/80 backdrop-blur-sm"
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="h-10 w-10 animate-spin rounded-full border-4 border-accent border-t-transparent" />
                  <p className="font-mono text-xs font-bold text-accent uppercase tracking-widest">Generating Branded PDF...</p>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
