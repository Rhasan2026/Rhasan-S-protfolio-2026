"use client";

import { useEffect, useState } from "react";
import { NeonNightSky3D } from "./NeonNightSky3D";

/**
 * SiteBackground — the living atmosphere behind every page.
 *
 * A fixed, full-viewport 3D neon night sky (obsidian edition) with:
 *  - randomized star density / aurora intensity per visit → the site
 *    never looks exactly the same twice,
 *  - mobile-aware star budget (perf),
 *  - a film-grain overlay + vignette for a cinematic, premium finish.
 *
 * Purely decorative: pointer-events-none, aria-hidden, respects
 * prefers-reduced-motion (static frame instead of animation).
 */
export default function SiteBackground() {
  // Randomized per visit — subtle, never distracting.
  const [tuning] = useState(() => {
    if (typeof window === "undefined") {
      return { stars: 260, aurora: 0.8, speed: 1.1 };
    }
    const mobile = window.innerWidth < 768;
    return {
      stars: mobile
        ? 120 + Math.floor(Math.random() * 40)
        : 220 + Math.floor(Math.random() * 90),
      aurora: 0.6 + Math.random() * 0.3,
      speed: 1.0 + Math.random() * 0.35,
    };
  });

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      {/* 3D flying starfield + aurora seas */}
      {mounted && (
        <NeonNightSky3D
          starCount={tuning.stars}
          auroraIntensity={tuning.aurora}
          baseSpeed={tuning.speed}
        />
      )}

      {/* Cinematic film grain */}
      <div className="grain-overlay" />

      {/* Vignette — keeps edges dark and content centered */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 90% at 50% 40%, transparent 55%, rgba(5,5,7,0.55) 100%)",
        }}
      />

      {/* Legibility floor — gentle darkening toward the very bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/3"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(5,5,7,0.35) 100%)",
        }}
      />
    </div>
  );
}
