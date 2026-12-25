"use client";

/**
 * Interactive Three.js hero centerpiece: triple-layer "Neural Core"
 * — deep indigo distorted inner mesh + electric-cyan glowing wireframe
 * cage + two counter-rotating gyroscope rings, wrapped in a field of
 * 180 floating ambient particles (20% Rust-ember energy nodes).
 *
 * Perfectly synced & interactive:
 *  • Frame-rate independent (delta-driven, damped easing everywhere)
 *  • Cursor tilt on desktop (lerp 0.06) / gentle auto-rotation on mobile
 *  • Page-scroll sync — the core drifts down, tilts and slows its spin
 *    as you scroll away, rings precess with scroll progress
 *  • Emissive "heartbeat" breathing on the inner core
 *  • Particles counter-parallax against the pointer for depth
 */
import { useMemo, useRef } from "react";
import { useMediaQuery } from "@/components/dynamic/DynamicLayouts";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { installThreeConsoleFilter } from "@/lib/three-console";

// Silence the benign R3F-internal THREE.Clock deprecation once, up front.
installThreeConsoleFilter();

const CYAN = new THREE.Color("#06B6D4");
const INDIGO = new THREE.Color("#6366F1");
const RUST = new THREE.Color("#F97316");
const PARTICLE_COUNT = 180;

// Per-mount random data is generated inside module-scope factories so the
// render phase itself stays pure (react-hooks/purity).
function makeWaveSeeds(): Float32Array {
  return Float32Array.from({ length: 4000 }, () => Math.random() * Math.PI * 2);
}

function makeParticleField(): { positions: Float32Array; colors: Float32Array } {
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const colors = new Float32Array(PARTICLE_COUNT * 3);
  const c = new THREE.Color();
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const r = 3.6 + Math.random() * 2.6;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
    // 20% Rust-ember energy nodes, 80% cyan ambient particles
    c.copy(Math.random() < 0.2 ? RUST : CYAN);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  return { positions, colors };
}

/** Normalised page-scroll progress (0 top … 1 bottom), read per frame. */
function readScrollProgress(): number {
  if (typeof window === "undefined") return 0;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  return Math.min(1, Math.max(0, window.scrollY / max));
}

function NeuralCore({
  autoRotate,
  scrollSync,
}: {
  autoRotate: boolean;
  scrollSync: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const coreMat = useRef<THREE.MeshStandardMaterial>(null);
  const cage = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  // Accumulated elapsed time — we never touch the deprecated THREE.Clock API.
  const elapsed = useRef(0);

  // Per-vertex wave seeds for the inner core
  const seeds = useMemo(() => makeWaveSeeds(), []);
  const basePositions = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(2.2, 2);
    const arr = (geo.getAttribute("position") as THREE.BufferAttribute).array.slice();
    geo.dispose();
    return arr as Float32Array;
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    elapsed.current += delta;
    const t = elapsed.current;

    // ── Scroll sync — the core settles & recedes as you leave the hero
    const sp = scrollSync ? readScrollProgress() : 0;
    const settle = Math.min(1, sp * 2.2); // hero occupies the top of the page

    // ── Gentle auto-rotation always; stronger reliance on mobile
    g.rotation.y += delta * (autoRotate ? 0.25 : 0.12) * (1 - settle * 0.65);

    // ── Cursor tilt via damped pointer (desktop)
    const damp = 1 - Math.exp(-6.5 * delta);
    const { pointer: p } = state;
    pointer.current.x += (p.x - pointer.current.x) * damp;
    pointer.current.y += (p.y - pointer.current.y) * damp;
    if (!autoRotate) {
      g.rotation.x = pointer.current.y * 0.45 + settle * 0.35;
      g.rotation.z = -pointer.current.x * 0.15;
      g.rotation.y += pointer.current.x * delta * 0.3;
    }

    // ── Recede on scroll — position + scale, transform-only (GPU cheap)
    g.position.y = -settle * 1.6;
    const s = 1 - settle * 0.18;
    g.scale.setScalar(s);

    // ── Gyroscope rings — counter-rotate + scroll precession
    if (ringA.current) {
      ringA.current.rotation.z += delta * 0.55;
      ringA.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.4) * 0.08 + settle * 0.5;
    }
    if (ringB.current) {
      ringB.current.rotation.z -= delta * 0.4;
      ringB.current.rotation.y = Math.PI / 3.4 + Math.cos(t * 0.33) * 0.09 - settle * 0.4;
    }

    // ── Cage slow counter-drift
    if (cage.current) cage.current.rotation.y -= delta * 0.06;

    // ── Emissive heartbeat — the core visibly breathes
    if (coreMat.current) {
      const beat = 0.5 + 0.16 * Math.sin(t * 1.9) + 0.06 * Math.sin(t * 4.7 + 1.3);
      coreMat.current.emissiveIntensity = beat;
    }

    // ── Inner core vertex wave (frame-rate independent via elapsed time)
    if (core.current) {
      const pos = core.current.geometry.getAttribute("position") as THREE.BufferAttribute;
      const count = Math.min(pos.count, seeds.length);
      for (let i = 0; i < count; i++) {
        const sd = seeds[i];
        pos.setZ(
          i,
          (basePositions[i * 3 + 2] ?? 0) * (1 + Math.sin(t * 1.4 + sd) * 0.06)
        );
        pos.setX(
          i,
          (basePositions[i * 3] ?? 0) * (1 + Math.cos(t * 1.1 + sd * 0.7) * 0.05)
        );
      }
      pos.needsUpdate = true;
      core.current.geometry.computeVertexNormals();
    }
  });

  return (
    <group ref={group}>
      {/* Inner Core — deep indigo distorted mesh with breathing emissive */}
      <mesh ref={core}>
        <icosahedronGeometry args={[2.2, 2]} />
        <meshStandardMaterial
          ref={coreMat}
          color={INDIGO}
          emissive={INDIGO}
          emissiveIntensity={0.55}
          roughness={0.35}
          metalness={0.1}
          flatShading
        />
      </mesh>
      {/* Outer Cage — electric cyan glowing wireframe */}
      <mesh ref={cage} scale={1.28}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.35} />
      </mesh>
      {/* Gyroscope Ring A — tilted cyan orbit */}
      <mesh ref={ringA} rotation={[Math.PI / 2.6, 0, 0]}>
        <torusGeometry args={[3.35, 0.014, 8, 128]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.55} />
      </mesh>
      {/* Gyroscope Ring B — counter-tilted indigo orbit with rust node */}
      <mesh ref={ringB} rotation={[0, Math.PI / 3.4, 0]}>
        <torusGeometry args={[3.75, 0.011, 8, 128]} />
        <meshBasicMaterial color={new THREE.Color("#818CF8")} transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

function Particles({ interactive }: { interactive: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const { pointer } = useThree();
  const smooth = useRef({ x: 0, y: 0 });
  const { positions, colors } = useMemo(() => makeParticleField(), []);

  useFrame((_, delta) => {
    const pts = ref.current;
    if (!pts) return;
    pts.rotation.y += delta * 0.05;
    pts.rotation.x += delta * 0.012;

    // Counter-parallax — particles drift against the cursor for depth.
    if (interactive) {
      const damp = 1 - Math.exp(-4 * delta);
      smooth.current.x += (pointer.x - smooth.current.x) * damp;
      smooth.current.y += (pointer.y - smooth.current.y) * damp;
      pts.position.x = -smooth.current.x * 0.55;
      pts.position.y = -smooth.current.y * 0.35;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function NeuralCoreCanvas() {
  // Coarse-pointer (mobile) devices get gentle auto-rotation instead of
  // cursor tracking — one shared, SSR-safe hook for the whole site.
  const autoRotate = useMediaQuery("(pointer: coarse)");
  const finePointer = useMediaQuery("(pointer: fine)");

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.6, 9], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      fallback={<CssFallback />}
    >
      <ambientLight intensity={0.7} />
      <pointLight position={[6, 6, 6]} intensity={40} color={CYAN} />
      <pointLight position={[-6, -4, -6]} intensity={30} color={INDIGO} />
      <NeuralCore autoRotate={autoRotate} scrollSync />
      <Particles interactive={finePointer} />
    </Canvas>
  );
}

function CssFallback() {
  return (
    <div
      aria-hidden
      className="flex h-full w-full items-center justify-center"
      style={{
        background:
          "radial-gradient(circle at 50% 45%, rgba(99,102,241,0.28) 0%, rgba(6,182,212,0.12) 42%, transparent 70%)",
      }}
    >
      <div className="animate-float-slow h-48 w-48 rounded-full border border-accent/40 bg-accent/10 shadow-[0_0_90px_-10px_rgba(6,182,212,0.55)]" />
    </div>
  );
}

export { CssFallback };
