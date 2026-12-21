"use client";

/**
 * Interactive Three.js hero centerpiece: dual-layer icosahedron "Neural Core"
 * — deep indigo distorted inner mesh + electric-cyan glowing wireframe cage
 * with 180 floating ambient particles (20% Rust-ember energy nodes).
 * Tilts toward the cursor (lerp 0.05) on desktop; auto-rotates gently on mobile.
 */
import { useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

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

function NeuralCore({ autoRotate }: { autoRotate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });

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

    // Gentle auto-rotation always; stronger reliance on mobile
    g.rotation.y += delta * (autoRotate ? 0.25 : 0.12);

    // Cursor tilt via lerped pointer (desktop)
    const { pointer: p } = state;
    pointer.current.x += (p.x - pointer.current.x) * 0.05;
    pointer.current.y += (p.y - pointer.current.y) * 0.05;
    if (!autoRotate) {
      g.rotation.x = pointer.current.y * 0.45;
      g.rotation.z = -pointer.current.x * 0.15;
      g.rotation.y += pointer.current.x * delta * 0.3;
    }

    // Inner core vertex wave
    if (core.current) {
      const pos = core.current.geometry.getAttribute("position") as THREE.BufferAttribute;
      const t = state.clock.elapsedTime;
      const count = Math.min(pos.count, seeds.length);
      for (let i = 0; i < count; i++) {
        const s = seeds[i];
        pos.setZ(
          i,
          (basePositions[i * 3 + 2] ?? 0) * (1 + Math.sin(t * 1.4 + s) * 0.06)
        );
        pos.setX(
          i,
          (basePositions[i * 3] ?? 0) * (1 + Math.cos(t * 1.1 + s * 0.7) * 0.05)
        );
      }
      pos.needsUpdate = true;
      core.current.geometry.computeVertexNormals();
    }
  });

  return (
    <group ref={group}>
      {/* Inner Core — deep indigo distorted mesh */}
      <mesh ref={core}>
        <icosahedronGeometry args={[2.2, 2]} />
        <meshStandardMaterial
          color={INDIGO}
          emissive={INDIGO}
          emissiveIntensity={0.55}
          roughness={0.35}
          metalness={0.1}
          flatShading
        />
      </mesh>
      {/* Outer Cage — electric cyan glowing wireframe */}
      <mesh scale={1.28}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const { positions, colors } = useMemo(() => makeParticleField(), []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.05;
      ref.current.rotation.x += delta * 0.012;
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
  const [autoRotate, setAutoRotate] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    // Coarse-pointer (mobile) devices get gentle auto-rotation instead of cursor tracking
    const mq = window.matchMedia("(pointer: coarse)");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync media query read on mount
    setAutoRotate(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setAutoRotate(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (failed) return <CssFallback />;

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.6, 9], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      onError={() => setFailed(true)}
    >
      <ambientLight intensity={0.7} />
      <pointLight position={[6, 6, 6]} intensity={40} color={CYAN} />
      <pointLight position={[-6, -4, -6]} intensity={30} color={INDIGO} />
      <NeuralCore autoRotate={autoRotate} />
      <Particles />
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
