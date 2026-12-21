"use client";

import React, { useEffect, useRef, useState } from "react";

export type SkyTheme = "dark" | "light";

export interface NeonNightSky3DProps {
  /** Number of 3D stars projected through space */
  starCount?: number;
  /** Base forward flight speed */
  baseSpeed?: number;
  /** Intensity of neon aurora / gradient sea waves (0 to 1.5) */
  auroraIntensity?: number;
  /** Enable mouse/touch parallax and scroll warp */
  interactive?: boolean;
  /** Eye-friendly dual theme: Midnight Slate (dark) or Calm Sky & Gradient Sea (light) */
  theme?: SkyTheme;
  className?: string;
}

interface Star {
  x: number;
  y: number;
  z: number;
  prevZ: number;
  size: number;
  color: string;
  phase: number;
  twinkleSpeed: number;
}

interface AuroraRibbon {
  yRatio: number;
  amplitude: number;
  frequency: number;
  speed: number;
  phase: number;
  thickness: number;
  colors: [string, string, string];
}

const STAR_PALETTE_DARK = [
  "#E2E8F0", // soft slate white
  "#7DD3FC", // sky cyan
  "#38BDF8", // electric sky
  "#5EEAD4", // bioluminescent teal
  "#C4B5FD", // soft violet
  "#FCD34D", // warm amber glint
];

const STAR_PALETTE_LIGHT = [
  "#FFFFFF", // sunlit mist spark
  "#E0F2FE", // pale sky
  "#BAE6FD", // soft azure
  "#99F6E4", // seafoam glint
  "#FDE68A", // soft golden shimmer
];

const AURORA_RIBBONS_DARK: AuroraRibbon[] = [
  {
    yRatio: 0.34,
    amplitude: 48,
    frequency: 0.0022,
    speed: 0.00045,
    phase: 0,
    thickness: 210,
    colors: ["rgba(14, 165, 233, 0.24)", "rgba(20, 184, 166, 0.16)", "rgba(15, 23, 42, 0)"],
  },
  {
    yRatio: 0.5,
    amplitude: 62,
    frequency: 0.0018,
    speed: -0.00038,
    phase: 2.1,
    thickness: 250,
    colors: ["rgba(99, 102, 241, 0.20)", "rgba(56, 189, 248, 0.18)", "rgba(15, 23, 42, 0)"],
  },
  {
    yRatio: 0.66,
    amplitude: 44,
    frequency: 0.0026,
    speed: 0.00052,
    phase: 4.3,
    thickness: 220,
    colors: ["rgba(217, 70, 239, 0.16)", "rgba(45, 212, 191, 0.14)", "rgba(15, 23, 42, 0)"],
  },
];

const AURORA_RIBBONS_LIGHT: AuroraRibbon[] = [
  {
    yRatio: 0.62,
    amplitude: 28,
    frequency: 0.0024,
    speed: 0.0004,
    phase: 0.4,
    thickness: 210,
    colors: ["rgba(56, 189, 248, 0.32)", "rgba(45, 212, 191, 0.22)", "rgba(224, 242, 254, 0)"],
  },
  {
    yRatio: 0.72,
    amplitude: 34,
    frequency: 0.002,
    speed: -0.00034,
    phase: 2.4,
    thickness: 230,
    colors: ["rgba(14, 116, 144, 0.26)", "rgba(15, 118, 110, 0.20)", "rgba(224, 242, 254, 0)"],
  },
  {
    yRatio: 0.82,
    amplitude: 22,
    frequency: 0.0028,
    speed: 0.00048,
    phase: 4.7,
    thickness: 210,
    colors: ["rgba(217, 119, 6, 0.12)", "rgba(13, 148, 136, 0.24)", "rgba(224, 242, 254, 0)"],
  },
];

/**
 * NeonNightSky3D
 * High-DPI HTML5 Canvas background featuring a 3D perspective flying starfield,
 * neon sea-like aurora waves (Dark Mode) / calm light-blue gradient seas (Light Mode),
 * smooth exponential camera damping, and scroll-triggered star-warp boost.
 */
export function NeonNightSky3D({
  starCount = 260,
  baseSpeed = 1.1,
  auroraIntensity = 0.85,
  interactive = true,
  theme = "dark",
  className = "",
}: NeonNightSky3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const propsRef = useRef({ starCount, baseSpeed, auroraIntensity, interactive, theme });

  useEffect(() => {
    propsRef.current = { starCount, baseSpeed, auroraIntensity, interactive, theme };
  }, [starCount, baseSpeed, auroraIntensity, interactive, theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const maxDepth = 1200;
    const fov = 340;

    let camX = 0;
    let camY = 0;
    let targetCamX = 0;
    let targetCamY = 0;
    let scrollWarp = 0;
    let currentSpeed = propsRef.current.baseSpeed;
    let currentIntensity = propsRef.current.auroraIntensity;
    let lastTheme = propsRef.current.theme;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();

    const pickColor = (themeMode: SkyTheme) => {
      const palette = themeMode === "dark" ? STAR_PALETTE_DARK : STAR_PALETTE_LIGHT;
      return palette[Math.floor(Math.random() * palette.length)];
    };

    const createStar = (randomZ = true): Star => {
      const spreadX = Math.max(width, 1000) * 1.45;
      const spreadY = Math.max(height, 700) * 1.45;
      const z = randomZ ? Math.random() * maxDepth + 40 : maxDepth;
      return {
        x: (Math.random() - 0.5) * spreadX,
        y: (Math.random() - 0.5) * spreadY,
        z,
        prevZ: z,
        size: Math.random() * 1.8 + 0.5,
        color: pickColor(propsRef.current.theme),
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.0015 + Math.random() * 0.003,
      };
    };

    let stars: Star[] = [];

    const recolorStars = (themeMode: SkyTheme) => {
      for (let i = 0; i < stars.length; i++) {
        stars[i].color = pickColor(themeMode);
      }
    };

    const syncStarCount = () => {
      const target = Math.max(40, Math.min(800, propsRef.current.starCount));
      while (stars.length < target) stars.push(createStar(true));
      if (stars.length > target) stars.length = target;
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (stars.length === 0) syncStarCount();
    };

    const drawSkyBackdrop = () => {
      const isDark = propsRef.current.theme === "dark";
      const grad = ctx.createLinearGradient(0, 0, 0, height);

      if (isDark) {
        // Dimmed Midnight Slate base (no harsh #000000)
        grad.addColorStop(0, "#0F172A");
        grad.addColorStop(0.55, "#111C33");
        grad.addColorStop(1, "#0B1222");
      } else {
        // Calm Light Blue Sky transitioning into soft aqua horizon
        grad.addColorStop(0, "#CBE4F6");
        grad.addColorStop(0.45, "#DCEEFB");
        grad.addColorStop(0.72, "#E4F4F3");
        grad.addColorStop(1, "#B8E1E6");
      }

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Subtle atmospheric glow near horizon
      const radial = ctx.createRadialGradient(
        width * 0.5 + camX * 0.2,
        height * (isDark ? 0.52 : 0.32),
        20,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.65
      );
      if (isDark) {
        radial.addColorStop(0, "rgba(56, 189, 248, 0.08)");
        radial.addColorStop(1, "rgba(15, 23, 42, 0)");
      } else {
        radial.addColorStop(0, "rgba(255, 251, 235, 0.45)");
        radial.addColorStop(1, "rgba(224, 242, 254, 0)");
      }
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);
    };

    const drawAuroraSeas = (time: number) => {
      const intensity = currentIntensity;
      if (intensity <= 0.01) return;

      const isDark = propsRef.current.theme === "dark";
      const ribbons = isDark ? AURORA_RIBBONS_DARK : AURORA_RIBBONS_LIGHT;

      ctx.save();
      ctx.globalCompositeOperation = isDark ? "screen" : "source-over";
      ctx.globalAlpha = Math.min(1.2, intensity);

      for (const ribbon of ribbons) {
        const baseY = height * ribbon.yRatio + camY * 0.12;
        const grad = ctx.createLinearGradient(0, baseY - ribbon.amplitude, 0, baseY + ribbon.thickness);
        grad.addColorStop(0, ribbon.colors[0]);
        grad.addColorStop(0.55, ribbon.colors[1]);
        grad.addColorStop(1, ribbon.colors[2]);

        ctx.beginPath();
        ctx.moveTo(0, height);

        const step = Math.max(18, Math.floor(width / 48));
        for (let x = 0; x <= width + step; x += step) {
          const wave1 = Math.sin(x * ribbon.frequency + time * ribbon.speed + ribbon.phase) * ribbon.amplitude;
          const wave2 = Math.cos(x * ribbon.frequency * 0.55 - time * ribbon.speed * 0.7) * (ribbon.amplitude * 0.35);
          ctx.lineTo(x, baseY + wave1 + wave2);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      }

      ctx.restore();
    };

    const drawStars = (time: number, dt: number) => {
      const cx = width * 0.5 + camX;
      const cy = height * 0.5 + camY;
      const frameScale = dt / 16.67;
      const speed = (currentSpeed * 3.8 + scrollWarp) * frameScale;
      const isDark = propsRef.current.theme === "dark";

      ctx.lineCap = "round";

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.prevZ = s.z;
        s.z -= speed;

        if (s.z <= 20) {
          stars[i] = createStar(false);
          continue;
        }

        const scale = fov / s.z;
        const px = s.x * scale + cx;
        const py = s.y * scale + cy;

        const prevScale = fov / s.prevZ;
        const ppx = s.x * prevScale + cx;
        const ppy = s.y * prevScale + cy;

        if (px < -40 || px > width + 40 || py < -40 || py > height + 40) {
          stars[i] = createStar(false);
          continue;
        }

        const depthAlpha = Math.max(0, Math.min(1, 1 - s.z / maxDepth));
        const twinkle = 0.72 + 0.28 * Math.sin(time * s.twinkleSpeed + s.phase);
        const alpha = depthAlpha * twinkle * (isDark ? 0.92 : 0.6);
        const radius = Math.max(0.45, s.size * scale * 0.65);

        // Motion streak when moving faster or scrolling
        if (speed > 2.2) {
          ctx.beginPath();
          ctx.moveTo(ppx, ppy);
          ctx.lineTo(px, py);
          ctx.strokeStyle = s.color;
          ctx.globalAlpha = alpha * (isDark ? 0.55 : 0.35);
          ctx.lineWidth = Math.max(0.5, radius * 0.85);
          ctx.stroke();
        }

        // Foreground soft halo for close stars
        if (depthAlpha > 0.68 && isDark) {
          ctx.beginPath();
          ctx.arc(px, py, radius * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = s.color;
          ctx.globalAlpha = alpha * 0.14;
          ctx.fill();
        }

        // Core star dot
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!propsRef.current.interactive) return;
      const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      targetCamX = -nx * 70;
      targetCamY = -ny * 46;
    };

    const handleScroll = () => {
      if (!propsRef.current.interactive) return;
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollY);
      lastScrollY = currentY;
      scrollWarp = Math.min(28, scrollWarp + delta * 0.14);
    };

    const animate = (time: number) => {
      const dt = Math.min(time - lastTime, 50);
      lastTime = time;
      const frameScale = dt / 16.67;
      const damp = 1 - Math.exp(-0.08 * frameScale);

      syncStarCount();

      if (propsRef.current.theme !== lastTheme) {
        lastTheme = propsRef.current.theme;
        recolorStars(lastTheme);
      }

      camX += (targetCamX - camX) * damp;
      camY += (targetCamY - camY) * damp;
      currentSpeed += (propsRef.current.baseSpeed - currentSpeed) * damp;
      currentIntensity += (propsRef.current.auroraIntensity - currentIntensity) * damp;
      scrollWarp *= Math.pow(0.92, frameScale);

      drawSkyBackdrop();
      drawAuroraSeas(time);
      drawStars(time, dt);

      rafId = requestAnimationFrame(animate);
    };

    resize();
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    if (resizeObserver && canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}

/**
 * Interactive Preview Console
 * Default export so the component renders live with theme toggle and sliders.
 */
export default function App() {
  const [theme, setTheme] = useState<SkyTheme>("dark");
  const [starCount, setStarCount] = useState(260);
  const [baseSpeed, setBaseSpeed] = useState(1.1);
  const [auroraIntensity, setAuroraIntensity] = useState(0.85);
  const [interactive, setInteractive] = useState(true);

  const isDark = theme === "dark";

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-500 ${
        isDark ? "bg-[#0F172A] text-[#F1F5F9]" : "bg-[#E0F2FE] text-[#0F172A]"
      }`}
    >
      {/* Fixed Full-Viewport 3D Background Canvas */}
      <div className="fixed inset-0 z-0">
        <NeonNightSky3D
          theme={theme}
          starCount={starCount}
          baseSpeed={baseSpeed}
          auroraIntensity={auroraIntensity}
          interactive={interactive}
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 flex min-h-screen flex-col justify-between p-4 sm:p-8 lg:p-10">
        {/* Hero Card */}
        <main className="mx-auto my-auto flex max-w-3xl flex-col items-center text-center">
          <div
            className={`mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs backdrop-blur-md transition-colors ${
              isDark
                ? "border-[#38BDF8]/30 bg-[#1E293B]/75 text-[#BAE6FD]"
                : "border-[#0F766E]/25 bg-white/75 text-[#115E59]"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isDark ? "bg-[#38BDF8]" : "bg-[#0F766E]"
              }`}
            />
            {isDark ? "Midnight Slate • Neon Aurora" : "Calm Sky • Gradient Sea"}
          </div>

          <h1
            className={`text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl ${
              isDark ? "text-[#F1F5F9]" : "text-[#0F172A]"
            }`}
          >
            3D Flying Sky &amp;{" "}
            <span className={isDark ? "text-[#38BDF8]" : "text-[#0F766E]"}>
              {isDark ? "Neon Aurora Seas" : "Gradient Seas"}
            </span>
          </h1>

          <p
            className={`mt-4 max-w-xl text-base leading-relaxed sm:text-lg ${
              isDark ? "text-[#CBD5E1]" : "text-[#1E293B]"
            }`}
          >
            Smooth, frame-rate-independent 3D starfield with eye-friendly dual themes.
            Move your cursor or touch the screen for parallax damping, and tune every parameter live below.
          </p>
        </main>

        {/* Bottom Glass Control Bar */}
        <footer
          className={`mx-auto mt-8 w-full max-w-4xl rounded-2xl border p-4 shadow-xl backdrop-blur-xl transition-colors sm:p-5 ${
            isDark
              ? "border-white/10 bg-[#1E293B]/80 text-[#F1F5F9]"
              : "border-[#0F172A]/10 bg-white/80 text-[#0F172A]"
          }`}
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="flex flex-col gap-1.5 text-xs font-medium">
              <span className={isDark ? "text-[#CBD5E1]" : "text-[#334155]"}>
                Stars: <strong className="font-mono">{starCount}</strong>
              </span>
              <input
                type="range"
                min={60}
                max={600}
                step={20}
                value={starCount}
                onChange={(e) => setStarCount(Number(e.target.value))}
                className="accent-[#38BDF8]"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium">
              <span className={isDark ? "text-[#CBD5E1]" : "text-[#334155]"}>
                Speed: <strong className="font-mono">{baseSpeed.toFixed(1)}x</strong>
              </span>
              <input
                type="range"
                min={0.2}
                max={4}
                step={0.1}
                value={baseSpeed}
                onChange={(e) => setBaseSpeed(Number(e.target.value))}
                className="accent-[#38BDF8]"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium">
              <span className={isDark ? "text-[#CBD5E1]" : "text-[#334155]"}>
                Aurora / Sea: <strong className="font-mono">{Math.round(auroraIntensity * 100)}%</strong>
              </span>
              <input
                type="range"
                min={0}
                max={1.3}
                step={0.05}
                value={auroraIntensity}
                onChange={(e) => setAuroraIntensity(Number(e.target.value))}
                className="accent-[#14B8A6]"
              />
            </label>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setInteractive((v) => !v)}
                className={`rounded-xl border px-3 py-2 font-mono text-xs transition ${
                  isDark
                    ? "border-white/15 bg-white/5 text-[#CBD5E1] hover:border-[#38BDF8]"
                    : "border-[#0F172A]/15 bg-[#0F172A]/5 text-[#1E293B] hover:border-[#0F766E]"
                }`}
              >
                Parallax: {interactive ? "On" : "Off"}
              </button>
              <button
                type="button"
                onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
                className={`rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition ${
                  isDark
                    ? "bg-[#38BDF8] text-[#0F172A] hover:bg-[#7DD3FC]"
                    : "bg-[#0F766E] text-white hover:bg-[#115E59]"
                }`}
              >
                Mode: {theme === "dark" ? "Dark" : "Light"}
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}