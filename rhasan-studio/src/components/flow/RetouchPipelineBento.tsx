"use client";

import { motion } from "framer-motion";
import { Upload, ScanLine, PenTool, Palette, BadgeCheck, Send } from "lucide-react";

const STEPS = [
  { id: "raw", label: "Raw Upload", sub: "SFTP · API · Drive drop", icon: Upload, accent: "accent" },
  { id: "mask", label: "AI Pre-Mask", sub: "Segmentation draft, 40ms/img", icon: ScanLine, accent: "accent" },
  { id: "clip", label: "Hand Clipping Path", sub: "100% bezier — no auto-select", icon: PenTool, accent: "accent", chip: "$0.25+" },
  { id: "grade", label: "Color Grade", sub: "White balance · retouch · dust", icon: Palette, accent: "accent" },
  { id: "qa", label: "QA Pass", sub: "Senior retoucher sign-off", icon: BadgeCheck, accent: "accent" },
  { id: "ship", label: "Delivery", sub: "Marketplace-ready · any format", icon: Send, accent: "accent-emerald", badge: "6H TRIAL" },
];

export default function RetouchPipelineBento() {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div key={s.id} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.35 }} className="bento-card rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg bg-${s.accent}/10 text-${s.accent}`}>
                  <Icon size={17} strokeWidth={2} />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-primary">{s.label}</p>
                  <p className="text-[11px] text-muted">{s.sub}</p>
                </div>
              </div>
              {s.chip && <span className="mt-3 inline-block rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[10px] font-bold text-accent">{s.chip}</span>}
              {s.badge && <span className="mt-3 inline-block rounded-full border border-accent-emerald/30 bg-accent-emerald/10 px-2 py-0.5 font-mono text-[10px] font-bold text-accent-emerald">{s.badge}</span>}
            </motion.div>
          );
        })}
      </div>
      <p className="text-center font-mono text-[11px] text-muted">LIVE PIPELINE · PROCESSING PULSE CYCLES EVERY 2.2S · 6-HOUR TRIAL DELIVERY</p>
    </div>
  );
}