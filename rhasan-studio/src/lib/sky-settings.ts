"use client";

/**
 * SkySettings — shared contract for the site-wide interactive sky system.
 *
 * One settings object drives the live NeonNightSky3D background and the
 * SkyConsole widget. Saved choices persist across visits via localStorage;
 * first-time visitors get a randomized "never the same twice" atmosphere.
 */

export type SkyTheme = "dark" | "light";

export interface SkySettings {
  theme: SkyTheme;
  stars: number;
  speed: number;
  aurora: number;
  interactive: boolean;
}

export const SKY_STORAGE_KEY = "rhasan-sky-settings";

/** Randomized defaults — the atmosphere is subtly unique per visit. */
export function randomSkySettings(): SkySettings {
  if (typeof window === "undefined") {
    return { theme: "dark", stars: 260, speed: 1.1, aurora: 0.8, interactive: true };
  }
  const mobile = window.innerWidth < 768;
  return {
    theme: "dark",
    stars: mobile
      ? 120 + Math.floor(Math.random() * 40)
      : 220 + Math.floor(Math.random() * 90),
    aurora: 0.6 + Math.random() * 0.3,
    speed: 1.0 + Math.random() * 0.35,
    interactive: true,
  };
}

/** Clamp + type-guard raw storage back into a valid SkySettings. */
export function sanitizeSkySettings(raw: unknown): SkySettings | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Partial<SkySettings>;
  if (r.theme !== "dark" && r.theme !== "light") return null;
  const clamp = (v: unknown, min: number, max: number, fallback: number) => {
    const n = typeof v === "number" && Number.isFinite(v) ? v : fallback;
    return Math.min(max, Math.max(min, n));
  };
  return {
    theme: r.theme,
    stars: Math.round(clamp(r.stars, 40, 700, 260)),
    speed: clamp(r.speed, 0.2, 4, 1.1),
    aurora: clamp(r.aurora, 0, 1.3, 0.8),
    interactive: r.interactive !== false,
  };
}

export function loadSkySettings(): SkySettings | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SKY_STORAGE_KEY);
    if (!raw) return null;
    return sanitizeSkySettings(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveSkySettings(settings: SkySettings) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SKY_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    /* storage full or blocked — persistence is best-effort */
  }
}

/* ------------------------------------------------------------------ */
/* External store (consumed via React's useSyncExternalStore)          */
/* ------------------------------------------------------------------ */

/** Stable server/hydration snapshot — deterministic, so SSR output and the
 *  client's first hydration render always match. The real visitor settings
 *  (saved or randomized) swap in right after hydration. */
const SERVER_DEFAULTS: SkySettings = {
  theme: "dark",
  stars: 260,
  speed: 1.1,
  aurora: 0.8,
  interactive: true,
};

const listeners = new Set<() => void>();
let snapshot: SkySettings | null = null;

function publish(next: SkySettings) {
  snapshot = next;
  saveSkySettings(next);
  listeners.forEach((listener) => listener());
}

/** Subscribe helper for useSyncExternalStore. */
export function subscribeSkySettings(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Client snapshot: saved preferences, or a fresh randomized atmosphere. */
export function getSkySnapshot(): SkySettings {
  if (snapshot === null) snapshot = loadSkySettings() ?? randomSkySettings();
  return snapshot;
}

/** Server snapshot: fixed defaults (never touches window). */
export function getServerSkySnapshot(): SkySettings {
  return SERVER_DEFAULTS;
}

/** Merge a partial update into the live settings and persist it. */
export function updateSkySettings(next: Partial<SkySettings>): void {
  const merged = sanitizeSkySettings({ ...getSkySnapshot(), ...next });
  if (merged) publish(merged);
}

/** Re-roll the randomized tuning, keeping the visitor's chosen theme. */
export function resetSkySettings(): void {
  const fresh = randomSkySettings();
  const merged = sanitizeSkySettings({ ...fresh, theme: getSkySnapshot().theme });
  if (merged) publish(merged);
}
