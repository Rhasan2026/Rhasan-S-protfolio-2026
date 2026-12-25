"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, RotateCcw } from "lucide-react";
import type { SkySettings, SkyTheme } from "@/lib/sky-settings";

/**
 * SkyConsole — the visitor-facing cockpit for the living background.
 *
 * A floating glass button (bottom-left) that expands into a compact
 * control card: theme switch (Obsidian Midnight / Calm Sky), live
 * sliders for star density, flight speed and aurora intensity, plus a
 * parallax toggle and reset. Every change propagates to the canvas
 * instantly — stars re-tint in place, speeds cross-fade with damping.
 */
export function SkyConsole({
  settings,
  onChange,
  onReset,
}: {
  settings: SkySettings;
  onChange: (next: Partial<SkySettings>) => void;
  onReset: () => void;
}) {
  const [open, setOpen] = useState(false);
  const isDark = settings.theme === "dark";
  const pathname = usePathname();

  // Never leave the panel open across navigation — it would obscure
  // the next page's first screen. Adjusted during render (React's
  // recommended pattern; no cascading effect).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  return (
    <div className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-[max(1.25rem,env(safe-area-inset-left))] z-40">
      {/* Mobile scrim — dims content while tuning, tap anywhere to dismiss */}
      <AnimatePresence>
        {open && (
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            aria-label="Close sky settings"
            className="fixed inset-0 z-0 cursor-default bg-obsidian/50 backdrop-blur-[2px] sm:hidden"
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="glass-surface absolute bottom-16 left-0 z-10 w-[248px] rounded-2xl border border-border-subtle p-4 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)]"
            role="group"
            aria-label="Sky settings"
          >
            {/* Theme segmented control */}
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
                Sky Mode
              </p>
              <button
                type="button"
                onClick={onReset}
                aria-label="Reset sky to defaults"
                title="Reset sky"
                className="rounded-lg p-1.5 text-muted transition-colors hover:bg-foreground/[0.06] hover:text-primary"
              >
                <RotateCcw size={13} strokeWidth={2} />
              </button>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-foreground/[0.04] p-1">
              {(
                [
                  { id: "dark", label: "Midnight", icon: Moon },
                  { id: "light", label: "Calm Sky", icon: Sun },
                ] as { id: SkyTheme; label: string; icon: typeof Moon }[]
              ).map((opt) => {
                const active = settings.theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ theme: opt.id })}
                    aria-pressed={active}
                    className={`relative flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
                      active ? "text-primary" : "text-secondary hover:text-primary"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skyThemePill"
                        className="absolute inset-0 rounded-lg bg-foreground/[0.09] ring-1 ring-foreground/15"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    <opt.icon size={13} strokeWidth={2} className="relative z-10" />
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Sliders */}
            <div className="mt-4 space-y-3.5">
              <Slider
                label="Stars"
                value={settings.stars}
                display={String(settings.stars)}
                min={60}
                max={600}
                step={20}
                accent="accent-cyan-400"
                onChange={(v) => onChange({ stars: v })}
              />
              <Slider
                label="Speed"
                value={settings.speed}
                display={`${settings.speed.toFixed(1)}x`}
                min={0.2}
                max={4}
                step={0.1}
                accent="accent-indigo-400"
                onChange={(v) => onChange({ speed: v })}
              />
              <Slider
                label={isDark ? "Aurora" : "Seas"}
                value={settings.aurora}
                display={`${Math.round(settings.aurora * 100)}%`}
                min={0}
                max={1.3}
                step={0.05}
                accent="accent-teal-400"
                onChange={(v) => onChange({ aurora: v })}
              />
            </div>

            {/* Parallax toggle */}
            <button
              type="button"
              onClick={() => onChange({ interactive: !settings.interactive })}
              aria-pressed={settings.interactive}
              className={`mt-4 flex w-full items-center justify-between rounded-xl border px-3 py-2 font-mono text-[11px] transition-colors ${
                settings.interactive
                  ? "border-accent/35 bg-accent/10 text-accent"
                  : "border-border-subtle bg-foreground/[0.03] text-muted hover:text-secondary"
              }`}
            >
              PARALLAX &amp; WARP
              <span
                className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                  settings.interactive ? "bg-accent/70" : "bg-foreground/10"
                }`}
              >
                <span
                  className={`absolute h-3 w-3 rounded-full bg-white transition-all ${
                    settings.interactive ? "left-[14px]" : "left-0.5"
                  }`}
                />
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating trigger */}
      <motion.button
        type="button"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 22 }}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close sky settings" : "Open sky settings"}
        aria-expanded={open}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className={`icon-glass relative z-20 h-11 w-11 cursor-pointer rounded-full text-primary ${
          open ? "border-accent/50 bg-accent/10" : ""
        }`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={isDark ? "text-accent" : "text-accent-rust"}
        >
          <defs>
            <linearGradient id="skyRhGrad" x1="20" y1="18" x2="100" y2="102" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="50%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
            <linearGradient id="skyRhGlass" x1="20" y1="18" x2="100" y2="102" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#6366F1" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.16" />
            </linearGradient>
          </defs>
          <path d="M28 40L60 21.5L81 33.5L74 37.5L60 29.5L35 44L28 40Z" fill="url(#skyRhGlass)" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M28 40L48 51.5C53.5 54.7 56 59 56 64.5C56 69.5 53 72.8 48.5 72.2L58.5 96L50 91.2L40.5 68.5L35 65.4V83L28 79V40Z" fill="url(#skyRhGlass)" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M35 50.5L46 56.8C48.2 58.1 49.2 60.1 49.2 62.5C49.2 64.8 48 65.9 46 64.8L35 58.5V50.5Z" fill="#09090B" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M62.5 55L69.5 51V66.5L85 57.5V42L92 38V77L85 81V65.5L69.5 74.5V90L62.5 94V55Z" fill="url(#skyRhGlass)" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="50" cy="31" r="2.8" fill="currentColor" />
          <circle cx="31.5" cy="62" r="2.2" fill="currentColor" />
          <circle cx="66" cy="72" r="2.4" fill="currentColor" />
          <circle cx="88.5" cy="59" r="2.4" fill="currentColor" />
        </svg>
        {/* Gentle attention pulse — first 3 seconds only */}
        {!open && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 animate-sky-attention rounded-full"
          />
        )}
      </motion.button>
    </div>
  );
}

function Slider({
  label,
  value,
  display,
  min,
  max,
  step,
  accent,
  onChange,
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  accent: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="flex items-center justify-between text-[11px] font-medium text-secondary">
        {label}
        <span className="font-mono text-primary">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`w-full cursor-pointer ${accent}`}
        aria-label={label}
      />
    </label>
  );
}
