"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import React, { Component, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { DisciplineId } from "./instrument/types";

interface SculptureSceneProps {
  discipline: DisciplineId;
  lite: boolean;
  still: boolean;
}

const DISCIPLINE_TILT: Record<DisciplineId, [number, number]> = {
  physics: [0.14, 0.22],
  finance: [-0.08, 0.58],
  technology: [0.22, -0.36],
  ai: [-0.16, -0.62],
};

function KineticRibbonAssembly({ discipline, lite, still }: SculptureSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer, size } = useThree();

  const ribbonGeometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const steps = lite ? 72 : 120;
    for (let i = 0; i < steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const x = Math.sin(t) * 2.55 + Math.sin(t * 2) * 0.42;
      const y = Math.cos(t * 2) * 0.72 + Math.sin(t * 3) * 0.16;
      const z = Math.cos(t) * 1.15;
      points.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(points, true, "catmullrom", 0.5);
    return new THREE.TubeGeometry(curve, lite ? 96 : 168, 0.042, lite ? 10 : 16, true);
  }, [lite]);

  const secondaryArcGeometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const t = -0.75 + (i / steps) * Math.PI * 1.35;
      points.push(
        new THREE.Vector3(
          Math.cos(t) * 2.15,
          Math.sin(t * 1.4) * 0.85 - 0.15,
          Math.sin(t) * 0.95
        )
      );
    }
    const curve = new THREE.CatmullRomCurve3(points, false);
    return new THREE.TubeGeometry(curve, 64, 0.018, 8, false);
  }, []);

  useEffect(() => {
    return () => {
      ribbonGeometry.dispose();
      secondaryArcGeometry.dispose();
    };
  }, [ribbonGeometry, secondaryArcGeometry]);

  const isNarrow = size.width <= 800;
  const targetScale = isNarrow ? 0.68 : 0.96;
  const targetY = isNarrow ? 0.52 : 0.24;

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const [baseRx, baseRy] = DISCIPLINE_TILT[discipline];

    if (still) {
      groupRef.current.rotation.set(baseRx, baseRy, 0);
      groupRef.current.position.set(0, targetY, -0.4);
      groupRef.current.scale.setScalar(targetScale);
      return;
    }

    const t = state.clock.elapsedTime;
    const pointerX = lite ? 0 : pointer.x * 0.16;
    const pointerY = lite ? 0 : pointer.y * 0.1;

    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      baseRx + pointerY + Math.sin(t * 0.28) * 0.04,
      3.5,
      dt
    );
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      baseRy + pointerX + Math.cos(t * 0.22) * 0.08,
      3.5,
      dt
    );
    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      targetY + Math.sin(t * 0.45) * 0.04,
      3.5,
      dt
    );
    groupRef.current.scale.setScalar(targetScale);
  });

  return (
    <group ref={groupRef} position={[0, targetY, -0.4]} scale={targetScale}>
      {/* Continuous flowing metallic ribbon */}
      <mesh geometry={ribbonGeometry}>
        <meshStandardMaterial
          color="#B99B67"
          metalness={0.86}
          roughness={0.24}
          emissive="#3B202B"
          emissiveIntensity={0.22}
        />
      </mesh>

      {/* Precision burnished bronze structural arc */}
      <mesh geometry={secondaryArcGeometry}>
        <meshStandardMaterial
          color="#8B624A"
          metalness={0.82}
          roughness={0.3}
        />
      </mesh>

      {/* Layered translucent glass planes */}
      <mesh position={[-1.45, 0.35, -0.45]} rotation={[0.18, 0.42, -0.08]}>
        <planeGeometry args={[1.35, 1.85]} />
        <meshPhysicalMaterial
          color="#D6C39B"
          transparent
          opacity={0.075}
          roughness={0.14}
          metalness={0.15}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      <mesh position={[1.55, -0.15, -0.55]} rotation={[-0.14, -0.46, 0.06]}>
        <planeGeometry args={[1.45, 1.65]} />
        <meshPhysicalMaterial
          color="#A6A7AA"
          transparent
          opacity={0.065}
          roughness={0.16}
          metalness={0.18}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function SculptureFallback() {
  return <div className="hero-sculpture-fallback" aria-hidden="true" />;
}

export default function KineticSculpture({ discipline }: { discipline: DisciplineId }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [visible, setVisible] = useState(true);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const mReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mNarrow = window.matchMedia("(max-width: 800px)");
    setReduced(mReduced.matches);
    setNarrow(mNarrow.matches);

    const onReduced = () => setReduced(mReduced.matches);
    const onNarrow = () => setNarrow(mNarrow.matches);
    mReduced.addEventListener("change", onReduced);
    mNarrow.addEventListener("change", onNarrow);

    try {
      const canvas = document.createElement("canvas");
      setWebglReady(Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl")));
    } catch {
      setWebglReady(false);
    }

    return () => {
      mReduced.removeEventListener("change", onReduced);
      mNarrow.removeEventListener("change", onNarrow);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.05,
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (!webglReady) return <SculptureFallback />;

  const lite = reduced || narrow;

  return (
    <div ref={containerRef} className="hero-sculpture-canvas" aria-hidden="true">
      <SceneErrorBoundary fallback={<SculptureFallback />}>
        <Canvas
          frameloop={reduced || !visible ? "demand" : "always"}
          camera={{ position: [0, 0.1, 6.4], fov: 38 }}
          dpr={lite ? [1, 1.35] : [1, 1.65]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: lite ? "low-power" : "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
        >
          <ambientLight intensity={0.42} color="#20273A" />
          <directionalLight position={[4, 5, 4]} intensity={1.85} color="#D6C39B" />
          <directionalLight position={[-4, -2, 3]} intensity={0.9} color="#8B624A" />
          <pointLight position={[0, 1.6, -2.5]} intensity={1.35} color="#3B202B" />
          <KineticRibbonAssembly discipline={discipline} lite={lite} still={reduced} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
