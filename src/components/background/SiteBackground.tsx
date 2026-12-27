"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useMounted } from "@/components/dynamic/DynamicLayouts";

// Lazy-load the Three.js sky and its console: both are client-only and
// decorative/interactive chrome, so they should not block the initial
// bundle of every route (rendered from the root layout). The site renders
// fully without them; they stream in after mount.
const NeonNightSky3D = dynamic(
  () => import("./NeonNightSky3D").then((m) => m.NeonNightSky3D),
  { ssr: false },
);
const SkyConsole = dynamic(
  () => import("./SkyConsole").then((m) => m.SkyConsole),
  { ssr: false },
);
import {
  getServerSkySnapshot,
  getSkySnapshot,
  resetSkySettings,
  subscribeSkySettings,
  updateSkySettings,
} from "@/lib/sky-settings";
/**
 * SiteBackground: the living, fully interactive atmosphere behind every page.
 *
 *  - dual-theme 3D sky: Obsidian Midnight (brand) or Calm Sky & Gradient Sea,
 *  - randomized star density / aurora intensity / flight speed per visit
 *    (the site never looks exactly the same twice),
 *  - a floating SkyConsole so every visitor can tune the sky live: 
 *    theme, stars, speed, aurora and parallax: persisted to localStorage,
 *  - mobile-aware star budget + cinematic grain & vignette overlays that
 *    adapt to the active theme.
 *
 * The canvas layer itself is decorative (pointer-events-none, aria-hidden);
 * only the console is interactive.
 */
export default function SiteBackground() {
 // The sky settings live in a tiny external store (localStorage-backed)
 // consumed through useSyncExternalStore: the server renders fixed
 // defaults, hydration matches perfectly, and saved preferences (or a
 // fresh randomized atmosphere for first-time visitors) swap in right
 // after mount: the canvas damps every parameter, so the cross-fade is
 // buttery.
  const settings = useSyncExternalStore(
    subscribeSkySettings,
    getSkySnapshot,
    getServerSkySnapshot,
  );
  const mounted = useMounted();

  // The Three.js sky (900KB chunk) mounts on idle so it never competes
  // with hydration/INP on first load; the solid themed page background
  // shows until the canvas fades in. Fallback timer covers engines
  // without requestIdleCallback.
  const [skyReady, setSkyReady] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const start = () => {
      if (!cancelled) setSkyReady(true);
    };
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(start, { timeout: 1800 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(id);
      };
    }
    const timer = setTimeout(start, 900);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

 // Theme-aware CSS hook: flips gradient text tones & secondary text for
 // the daybreak sky via `html.sky-light` overrides in globals.css.
  useEffect(() => {
    document.documentElement.classList.toggle("sky-light", settings.theme === "light");
  }, [settings.theme]);

  const isDark = settings.theme === "dark";

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        {skyReady && (
          <NeonNightSky3D
            starCount={settings.stars}
            auroraIntensity={settings.aurora}
            baseSpeed={settings.speed}
            interactive={settings.interactive}
            theme={settings.theme}
          />
        )}

        {/* Cinematic film grain: softer on the light sky */}
        <div
          className="grain-overlay"
          style={isDark ? undefined : { opacity: 0.03, mixBlendMode: "multiply" }}
        />

        {/* Daybreak veil (light theme): a white wash over the calm sky.
            Light-mode text tokens are dark slate, so the veil must lighten
            (never darken): it keeps the pastel canvas behind the page
            uniformly bright at every scroll position — no dark bands
            repeating through full-page captures, no washed-out copy. */}
        {!isDark && (
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(248,250,252,0.45) 42%, rgba(255,255,255,0.60) 100%)",
            }}
          />
        )}

        {/* Vignette: keeps edges dark and content centered (midnight),
            a slate frame on the daybreak sky. */}
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? "radial-gradient(ellipse 120% 90% at 50% 40%, transparent 55%, rgba(5,5,7,0.55) 100%)"
              : "radial-gradient(ellipse 120% 90% at 50% 40%, transparent 58%, rgba(100,116,139,0.14) 100%)",
          }}
        />

        {/* Legibility floor toward the very bottom */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/3"
          style={{
            background: isDark
              ? "linear-gradient(180deg, transparent 0%, rgba(5,5,7,0.35) 100%)"
              : "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.38) 100%)",
          }}
        />
      </div>

      {/* Visitor-facing cockpit for the living sky (client-only, never
          rendered during SSR or hydration) */}
      {mounted && (
        <SkyConsole settings={settings} onChange={updateSkySettings} onReset={resetSkySettings} />
      )}
    </>
  );
}
