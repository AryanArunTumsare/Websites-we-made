"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

export type HeroFocusTopic = "physics" | "markets" | "software" | "AI";

const TOPIC_PRESETS: Record<
  HeroFocusTopic,
  { tiltX: number; tiltY: number; speed: number; accent: string }
> = {
  physics: { tiltX: 0.25, tiltY: 0.4, speed: 0.42, accent: "#00a8bd" },
  markets: { tiltX: -0.18, tiltY: 0.85, speed: 0.56, accent: "#d1fa17" },
  software: { tiltX: 0.38, tiltY: -0.5, speed: 0.48, accent: "#5e3dd8" },
  AI: { tiltX: -0.28, tiltY: -0.95, speed: 0.65, accent: "#5ce7f8" },
};

function OrbitalCrystal({
  topic,
  theme,
  reducedMotion,
}: {
  topic: HeroFocusTopic;
  theme: "light" | "dark";
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  const preset = TOPIC_PRESETS[topic] ?? TOPIC_PRESETS.physics;
  const ringColor = theme === "dark" ? "#5ce7f8" : "#008b9e";
  const wireColor = theme === "dark" ? "#f4f7f9" : "#0e1216";

  const crystalEdges = useMemo(() => {
    const ico = new THREE.OctahedronGeometry(0.92, 0);
    const edges = new THREE.EdgesGeometry(ico);
    ico.dispose();
    return edges;
  }, []);

  useEffect(() => {
    return () => {
      crystalEdges.dispose();
    };
  }, [crystalEdges]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);

    if (reducedMotion) {
      groupRef.current.rotation.set(preset.tiltX, preset.tiltY, 0);
      return;
    }

    const t = state.clock.elapsedTime;
    const pointerX = state.pointer.x * 0.24;
    const pointerY = state.pointer.y * 0.18;

    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      preset.tiltX + pointerY + Math.sin(t * 0.5) * 0.06,
      3.5,
      dt
    );
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      preset.tiltY + pointerX + t * preset.speed * 0.35,
      3.5,
      dt
    );

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * preset.speed * 0.45;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x -= dt * preset.speed * 0.6;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central faceted core */}
      <mesh>
        <octahedronGeometry args={[0.9, 0]} />
        <meshPhysicalMaterial
          color={preset.accent}
          roughness={0.18}
          metalness={0.15}
          transmission={0.55}
          thickness={0.8}
          transparent
          opacity={theme === "dark" ? 0.85 : 0.72}
        />
      </mesh>

      {/* Crisp geometric wireframe overlay */}
      <lineSegments geometry={crystalEdges}>
        <lineBasicMaterial color={wireColor} transparent opacity={theme === "dark" ? 0.55 : 0.45} />
      </lineSegments>

      {/* Precision gimbal rings */}
      <mesh ref={outerRingRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[1.45, 0.022, 12, 64]} />
        <meshStandardMaterial color={ringColor} metalness={0.75} roughness={0.25} />
      </mesh>

      <mesh ref={innerRingRef} rotation={[-Math.PI / 4, 0.5, 0]}>
        <torusGeometry args={[1.2, 0.016, 10, 56]} />
        <meshStandardMaterial color={preset.accent} metalness={0.65} roughness={0.3} />
      </mesh>
    </group>
  );
}

function StaticFallbackMark({ theme }: { theme: "light" | "dark" }) {
  const stroke = theme === "dark" ? "#5ce7f8" : "#008b9e";
  return (
    <svg viewBox="0 0 120 120" fill="none" className="hero-3d-fallback-svg" aria-hidden="true">
      <circle cx="60" cy="60" r="46" stroke={stroke} strokeWidth="1.2" strokeDasharray="4 4" />
      <polygon points="60,22 92,60 60,98 28,60" stroke="currentColor" strokeWidth="1.4" fill="rgba(92,231,248,0.16)" />
      <circle cx="60" cy="60" r="6" fill="#d1fa17" stroke="#000" strokeWidth="1.2" />
    </svg>
  );
}

export default function Hero3DAccent({
  topic,
  theme,
}: {
  topic: HeroFocusTopic;
  theme: "light" | "dark";
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState<boolean>(true);
  const [inView, setInView] = useState<boolean>(true);
  const [visibleTab, setVisibleTab] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") ||
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl");
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMq = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onMq);

    const onVisibility = () => {
      setVisibleTab(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);

    let observer: IntersectionObserver | null = null;
    if (containerRef.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          setInView(entries[0]?.isIntersecting ?? true);
        },
        { threshold: 0.05 }
      );
      observer.observe(containerRef.current);
    }

    return () => {
      mq.removeEventListener("change", onMq);
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, []);

  const shouldAnimate = webglSupported && inView && visibleTab && !reducedMotion;

  return (
    <div
      ref={containerRef}
      className="hero-3d-stage"
      aria-hidden="true"
      title={`3D focus: ${topic}`}
    >
      {!webglSupported ? (
        <StaticFallbackMark theme={theme} />
      ) : (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 4.1], fov: 38 }}
          frameloop={shouldAnimate ? "always" : "demand"}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={theme === "dark" ? 0.9 : 1.15} />
          <directionalLight position={[4, 5, 4]} intensity={1.8} color="#ffffff" />
          <pointLight position={[-3, -2, 3]} intensity={1.2} color="#5ce7f8" />
          <OrbitalCrystal topic={topic} theme={theme} reducedMotion={reducedMotion} />
        </Canvas>
      )}
    </div>
  );
}
