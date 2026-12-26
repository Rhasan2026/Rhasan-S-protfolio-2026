"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import {
  getServerSkySnapshot,
  getSkySnapshot,
  subscribeSkySettings,
  updateSkySettings,
} from "@/lib/sky-settings";

/**
 * ThemeToggle — the navbar's light/dark switch.
 *
 * It is a second UI surface for the SAME sky settings store that drives the
 * living 3D background and the SkyConsole: dark = "Obsidian Midnight",
 * light = "Calm Sky & Gradient Seas". Tapping here flips the whole site —
 * canvas, CSS tokens, gradient text and the console's segmented control —
 * from one atmosphere to the other in a single motion.
 */
export default function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeSkySettings,
    getSkySnapshot,
    getServerSkySnapshot,
  ).theme;

  // The SiteBackground applies `html.sky-light` on mount; make sure the
  // class is present even before the first sky-settings publish lands.
  useEffect(() => {
    document.documentElement.classList.toggle("sky-light", theme === "light");

    // Keep the mobile browser chrome in sync with the manual theme toggle.
    const meta =
      document.querySelector('meta[name="theme-color"]') ??
      document.createElement("meta");
    meta.setAttribute("name", "theme-color");
    meta.setAttribute(
      "content",
      theme === "light" ? "#f8fafc" : "#09090B",
    );
    if (!meta.isConnected) document.head.appendChild(meta);
  }, [theme]);

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() =>
        updateSkySettings({ theme: isDark ? "light" : "dark" })
      }
      aria-label={
        isDark ? "Switch to Calm Sky theme" : "Switch to Midnight theme"
      }
      title={isDark ? "Calm Sky" : "Midnight"}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle text-primary transition-colors hover:bg-foreground/[0.06] active:scale-95"
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}