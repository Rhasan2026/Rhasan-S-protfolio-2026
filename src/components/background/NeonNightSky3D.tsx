"use client";

import React, { useEffect, useRef } from "react";
import type { SkyTheme } from "@/lib/sky-settings";

export type { SkyTheme };

export interface NeonNightSky3DProps {
  /** Number of 3D stars projected through space */
  starCount?: number;
  /** Base forward flight speed */
  baseSpeed?: number;
  /** Intensity of neon aurora / gradient sea waves (0 to 1.5) */
  auroraIntensity?: number;
  /** Enable mouse/touch parallax and scroll warp */
  interactive?: boolean;
  /**
   * Eye-friendly dual theme: "dark" = Obsidian Midnight (brand default),
   * "light" = Calm Sky & Gradient Sea. Stars re-tint live on switch.
   */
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

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  hue: string;
}

/** Drifting nebula cloud: a huge soft radial glow slowly crossing the sky. */
interface Nebula {
  xRatio: number;
  yRatio: number;
  radiusRatio: number;
  color: string;
  driftX: number;
  driftY: number;
  phase: number;
}

/* Obsidian Midnight palette (brand dark) */
const STAR_PALETTE_DARK = [
  "#E4E4E7", // obsidian white
  "#7DD3FC", // sky cyan
  "#22D3EE", // accent cyan
  "#5EEAD4", // bioluminescent teal
  "#A5B4FC", // soft indigo
  "#C4B5FD", // soft violet
  "#FDBA74", // warm rust glint
];

/* Calm Sky palette (light) */
const STAR_PALETTE_LIGHT = [
  "#FFFFFF", // sunlit mist spark
  "#E0F2FE", // pale sky
  "#BAE6FD", // soft azure
  "#99F6E4", // seafoam glint
  "#FDE68A", // soft golden shimmer
];

/* Low-alpha obsidian ribbons: foreground copy stays readable */
const AURORA_RIBBONS_DARK: AuroraRibbon[] = [
  {
    yRatio: 0.42,
    amplitude: 46,
    frequency: 0.0022,
    speed: 0.00045,
    phase: 0,
    thickness: 230,
    colors: ["rgba(6, 182, 212, 0.14)", "rgba(20, 184, 166, 0.09)", "rgba(9, 9, 11, 0)"],
  },
  {
    yRatio: 0.58,
    amplitude: 60,
    frequency: 0.0018,
    speed: -0.00038,
    phase: 2.1,
    thickness: 260,
    colors: ["rgba(99, 102, 241, 0.13)", "rgba(34, 211, 238, 0.10)", "rgba(9, 9, 11, 0)"],
  },
  {
    yRatio: 0.74,
    amplitude: 42,
    frequency: 0.0026,
    speed: 0.00052,
    phase: 4.3,
    thickness: 220,
    colors: ["rgba(139, 92, 246, 0.10)", "rgba(45, 212, 191, 0.08)", "rgba(9, 9, 11, 0)"],
  },
];

/* Calm gradient seas for the light theme */
const AURORA_RIBBONS_LIGHT: AuroraRibbon[] = [
  {
    yRatio: 0.62,
    amplitude: 28,
    frequency: 0.0024,
    speed: 0.0004,
    phase: 0.4,
    thickness: 210,
    colors: ["rgba(56, 189, 248, 0.20)", "rgba(45, 212, 191, 0.14)", "rgba(224, 242, 254, 0)"],
  },
  {
    yRatio: 0.72,
    amplitude: 34,
    frequency: 0.002,
    speed: -0.00034,
    phase: 2.4,
    thickness: 230,
    colors: ["rgba(14, 116, 144, 0.16)", "rgba(15, 118, 110, 0.13)", "rgba(224, 242, 254, 0)"],
  },
  {
    yRatio: 0.82,
    amplitude: 22,
    frequency: 0.0028,
    speed: 0.00048,
    phase: 4.7,
    thickness: 210,
    colors: ["rgba(217, 119, 6, 0.10)", "rgba(13, 148, 136, 0.16)", "rgba(224, 242, 254, 0)"],
  },
];

const METEOR_HUES = ["#22D3EE", "#818CF8", "#5EEAD4", "#E4E4E7"];

/* Deep-space nebula clouds: dark theme only, ultra-low alpha */
const NEBULAE: Nebula[] = [
  {
    xRatio: 0.22,
    yRatio: 0.3,
    radiusRatio: 0.5,
    color: "rgba(99, 102, 241, 0.05)",
    driftX: 0.021,
    driftY: 0.014,
    phase: 0.7,
  },
  {
    xRatio: 0.74,
    yRatio: 0.52,
    radiusRatio: 0.58,
    color: "rgba(6, 182, 212, 0.045)",
    driftX: 0.016,
    driftY: 0.019,
    phase: 3.1,
  },
  {
    xRatio: 0.46,
    yRatio: 0.72,
    radiusRatio: 0.42,
    color: "rgba(139, 92, 246, 0.04)",
    driftX: 0.024,
    driftY: 0.011,
    phase: 5.0,
  },
];

/**
 * NeonNightSky3D: RhasanStudio edition
 * High-DPI canvas: 3D perspective starfield flying toward the camera,
 * dual-theme aurora seas (Obsidian Midnight / Calm Sky), nebula clouds,
 * meteors, damped cursor parallax, scroll-triggered warp and a
 * scroll-synced aurora rise. Frame-rate independent; honours
 * prefers-reduced-motion (renders a single static frame per theme).
 */
export function NeonNightSky3D({
  starCount = 260,
  baseSpeed = 1.1,
  auroraIntensity = 0.8,
  interactive = true,
  theme = "dark",
  className = "",
}: NeonNightSky3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const propsRef = useRef({ starCount, baseSpeed, auroraIntensity, interactive, theme });
  /** Set by the mount effect for reduced-motion visitors: repaints the
   *  static frame so SkyConsole changes (theme, stars, aurora, speed)
   *  still take effect without any animation. */
  const repaintRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    propsRef.current = { starCount, baseSpeed, auroraIntensity, interactive, theme };
 // Reduced-motion visitors get a static frame: repaint it whenever the
 // visitor retunes the sky (the animated path re-tints live instead).
    repaintRef.current?.();
  }, [starCount, baseSpeed, auroraIntensity, interactive, theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
    let scrollProgress = 0; // 0 top … 1 bottom, damped, syncs aurora & sky
    let currentSpeed = propsRef.current.baseSpeed;
    let currentIntensity = propsRef.current.auroraIntensity;
    let lastTheme = propsRef.current.theme;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let lastDraw = 0;
    let nextMeteorAt = performance.now() + 3200 + Math.random() * 4200;
    const meteors: Meteor[] = [];

    const pickColor = (themeMode: SkyTheme) => {
      const palette =
        themeMode === "dark" ? STAR_PALETTE_DARK : STAR_PALETTE_LIGHT;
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

    const stars: Star[] = [];

    /** Live theme switch: re-tint every star in place, no respawn flicker. */
    const recolorStars = (themeMode: SkyTheme) => {
      for (let i = 0; i < stars.length; i++) {
        stars[i].color = pickColor(themeMode);
      }
    };

    const syncStarCount = () => {
      const target = Math.max(40, Math.min(700, propsRef.current.starCount));
      while (stars.length < target) stars.push(createStar(true));
      if (stars.length > target) stars.length = target;
    };

    const spawnMeteor = () => {
      const fromLeft = Math.random() > 0.5;
      meteors.push({
        x: fromLeft ? -60 : width * (0.3 + Math.random() * 0.7),
        y: Math.random() * height * 0.4,
        vx: (fromLeft ? 1 : -0.4) * (7 + Math.random() * 5),
        vy: 3.2 + Math.random() * 2.4,
        life: 0,
        maxLife: 900 + Math.random() * 500,
        hue: METEOR_HUES[Math.floor(Math.random() * METEOR_HUES.length)],
      });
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

    const drawBackdrop = (targetCtx: CanvasRenderingContext2D = ctx) => {
      const isDark = propsRef.current.theme === "dark";
      const grad = targetCtx.createLinearGradient(0, 0, 0, height);

      if (isDark) {
 // Obsidian base: matches --background #09090B
        grad.addColorStop(0, "#0A0A0E");
        grad.addColorStop(0.55, "#0D0D13");
        grad.addColorStop(1, "#07070A");
      } else {
 // Calm Light Blue Sky transitioning into soft aqua horizon
        grad.addColorStop(0, "#D7EBFA");
        grad.addColorStop(0.45, "#E4F1FC");
        grad.addColorStop(0.72, "#E9F7F3");
        grad.addColorStop(1, "#CDEDF0");
      }
      targetCtx.fillStyle = grad;
      targetCtx.fillRect(0, 0, width, height);

 // Atmospheric glow near the horizon
      const radial = targetCtx.createRadialGradient(
        width * 0.5 + camX * 0.2,
        height * (isDark ? 0.46 : 0.32),
        20,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.68
      );
      if (isDark) {
        radial.addColorStop(0, "rgba(34, 211, 238, 0.05)");
        radial.addColorStop(0.5, "rgba(99, 102, 241, 0.03)");
        radial.addColorStop(1, "rgba(9, 9, 11, 0)");
      } else {
 // Warm sun bloom for the light theme
        radial.addColorStop(0, "rgba(255, 251, 235, 0.45)");
        radial.addColorStop(1, "rgba(224, 242, 254, 0)");
      }
      targetCtx.fillStyle = radial;
      targetCtx.fillRect(0, 0, width, height);
    };

    /** Slowly drifting nebula clouds: dark theme only. */
    const drawNebulae = (time: number, targetCtx: CanvasRenderingContext2D = ctx) => {
      const seconds = time / 1000;
      targetCtx.save();
      targetCtx.globalCompositeOperation = "screen";
      for (const n of NEBULAE) {
        const nx =
          width * (n.xRatio + Math.sin(seconds * n.driftX + n.phase) * 0.06);
        const ny =
          height * (n.yRatio + Math.cos(seconds * n.driftY + n.phase * 1.7) * 0.05);
        const r = Math.min(width, height) * n.radiusRatio;
        const grad = targetCtx.createRadialGradient(nx, ny, 0, nx, ny, r);
        grad.addColorStop(0, n.color);
        grad.addColorStop(1, "rgba(9, 9, 11, 0)");
        targetCtx.fillStyle = grad;
        targetCtx.fillRect(0, 0, width, height);
      }
      targetCtx.restore();
    };

    // Backdrop cache: the full-screen linear+radial gradients (and the
    // dark-only nebulae) are painted ONCE per resize/theme into an
    // offscreen canvas, then blitted per frame. This removes the most
    // expensive paint work from the 30fps loop (audits measure this).
    let backdropCache: HTMLCanvasElement | null = null;
    let backdropTheme: string | null = null;
    const paintBackdropCache = () => {
      const c = document.createElement("canvas");
      c.width = canvas.width;
      c.height = canvas.height;
      const off = c.getContext("2d");
      if (!off) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      off.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawBackdrop(off);
      if (propsRef.current.theme === "dark") {
        drawNebulae(performance.now(), off);
      }
      backdropCache = c;
      backdropTheme = propsRef.current.theme;
    };
    const drawBackdropCached = () => {
      if (
        !backdropCache ||
        backdropTheme !== propsRef.current.theme ||
        backdropCache.width !== canvas.width ||
        backdropCache.height !== canvas.height
      ) {
        paintBackdropCache();
      }
      if (backdropCache) {
        ctx.drawImage(backdropCache, 0, 0, width, height);
      } else {
        drawBackdrop();
      }
    };

    const drawAuroraSeas = (time: number) => {
      const intensity = currentIntensity;
      if (intensity <= 0.01) return;

      const isDark = propsRef.current.theme === "dark";
      const ribbons = isDark ? AURORA_RIBBONS_DARK : AURORA_RIBBONS_LIGHT;

      ctx.save();
      ctx.globalCompositeOperation = isDark ? "screen" : "source-over";
      ctx.globalAlpha = Math.min(1.2, intensity);

 // Scroll sync: seas rise gently as you travel down the page,
 // phase-shifted per ribbon so they never move as one slab.
      const scrollLift = scrollProgress * height * 0.22;

      for (const ribbon of ribbons) {
        const baseY =
          height * ribbon.yRatio + camY * 0.12 - scrollLift * ribbon.yRatio;
        const scrollPhase = scrollProgress * Math.PI * 1.6;
        const grad = ctx.createLinearGradient(
          0,
          baseY - ribbon.amplitude,
          0,
          baseY + ribbon.thickness
        );
        grad.addColorStop(0, ribbon.colors[0]);
        grad.addColorStop(0.55, ribbon.colors[1]);
        grad.addColorStop(1, ribbon.colors[2]);

        ctx.beginPath();
        ctx.moveTo(0, height);

        const step = Math.max(18, Math.floor(width / 48));
        for (let x = 0; x <= width + step; x += step) {
          const wave1 =
            Math.sin(
              x * ribbon.frequency +
                time * ribbon.speed +
                ribbon.phase +
                scrollPhase
            ) * ribbon.amplitude;
          const wave2 =
            Math.cos(x * ribbon.frequency * 0.55 - time * ribbon.speed * 0.7) *
            (ribbon.amplitude * 0.35);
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
 // Light theme stars run brighter: the daybreak veil sits above them.
        const alpha = depthAlpha * twinkle * (isDark ? 0.8 : 0.85);
        const radius = Math.max(0.45, s.size * scale * 0.65);

 // Motion streak when moving faster or scrolling
        if (speed > 2.2) {
          ctx.beginPath();
          ctx.moveTo(ppx, ppy);
          ctx.lineTo(px, py);
          ctx.strokeStyle = s.color;
          ctx.globalAlpha = alpha * (isDark ? 0.5 : 0.35);
          ctx.lineWidth = Math.max(0.5, radius * 0.85);
          ctx.stroke();
        }

 // Foreground soft halo for close stars (dark theme only)
        if (depthAlpha > 0.68 && isDark) {
          ctx.beginPath();
          ctx.arc(px, py, radius * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = s.color;
          ctx.globalAlpha = alpha * 0.12;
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

    const drawMeteors = (dt: number) => {
 // Shooting stars belong to the night sky only.
      if (propsRef.current.theme !== "dark") return;
      const frameScale = dt / 16.67;
      ctx.lineCap = "round";
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.life += dt;
        m.x += m.vx * frameScale;
        m.y += m.vy * frameScale;

        const t = m.life / m.maxLife;
        if (t >= 1 || m.x > width + 120 || m.y > height + 120) {
          meteors.splice(i, 1);
          continue;
        }

        const fade = Math.sin(Math.PI * t);
        const tailX = m.x - m.vx * 14;
        const tailY = m.y - m.vy * 14;

        const grad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        grad.addColorStop(0, "rgba(9,9,11,0)");
        grad.addColorStop(1, m.hue);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.strokeStyle = grad;
        ctx.globalAlpha = 0.55 * fade;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = m.hue;
        ctx.globalAlpha = 0.85 * fade;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!propsRef.current.interactive || reducedMotion) return;
      const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      targetCamX = -nx * 64;
      targetCamY = -ny * 42;
    };

    const handleScroll = () => {
      if (!propsRef.current.interactive || reducedMotion) return;
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollY);
      lastScrollY = currentY;
      scrollWarp = Math.min(26, scrollWarp + delta * 0.13);
    };

    /** Instant read of normalised scroll progress (damped in animate()). */
    const readProgress = () => {
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return Math.min(1, Math.max(0, window.scrollY / max));
    };

    const drawStaticFrame = () => {
      resize();
      syncStarCount();
      drawBackdropCached();
      drawAuroraSeas(performance.now());
      drawStars(performance.now(), 16.67);
    };

    const animate = (time: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(time - lastTime, 50);
      lastTime = time;
      // 30fps cap + hidden-tab skip: the starfield stays smooth while
      // halving main-thread canvas work (audits measure this loop).
      if (document.hidden || time - lastDraw < 33) return;
      lastDraw = time;
      const frameScale = dt / 16.67;
      const damp = 1 - Math.exp(-0.08 * frameScale);

      syncStarCount();

 // Live theme switch: re-tint stars in place (no respawn flicker).
      if (propsRef.current.theme !== lastTheme) {
        lastTheme = propsRef.current.theme;
        recolorStars(lastTheme);
 // Drop meteors instantly when leaving the night sky.
        if (lastTheme !== "dark") meteors.length = 0;
      }

      camX += (targetCamX - camX) * damp;
      camY += (targetCamY - camY) * damp;
      currentSpeed += (propsRef.current.baseSpeed - currentSpeed) * damp;
      currentIntensity += (propsRef.current.auroraIntensity - currentIntensity) * damp;
      scrollWarp *= Math.pow(0.92, frameScale);
      scrollProgress += (readProgress() - scrollProgress) * damp;

      if (time >= nextMeteorAt) {
        spawnMeteor();
        nextMeteorAt = time + 3800 + Math.random() * 5600;
      }

      drawBackdropCached();
      drawAuroraSeas(time);
      drawStars(time, dt);
      drawMeteors(dt);
    };

 // Reduced-motion: the canvas shows one static frame: repaint it
 // after any resize/rotation so the backdrop never goes blank.
    const onStaticResize = () => {
      resize();
      if (reducedMotion) drawStaticFrame();
    };

    resize();
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(onStaticResize) : null;
    if (resizeObserver && canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }
    window.addEventListener("resize", onStaticResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    if (reducedMotion) {
      drawStaticFrame();
 // Keep the static frame in sync with SkyConsole changes: a fresh
 // repaint re-tints stars, applies aurora/speed tuning and re-renders
 // the right theme's backdrop, all without animating anything.
      repaintRef.current = () => {
        if (propsRef.current.theme !== lastTheme) {
          lastTheme = propsRef.current.theme;
          recolorStars(lastTheme);
 // Drop meteors instantly when leaving the night sky.
          if (lastTheme !== "dark") meteors.length = 0;
        }
        currentSpeed = propsRef.current.baseSpeed;
        currentIntensity = propsRef.current.auroraIntensity;
        drawStaticFrame();
      };
    } else {
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      repaintRef.current = null;
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", onStaticResize);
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
