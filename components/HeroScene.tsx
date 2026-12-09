"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial, Sparkles } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function useMatch(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

function Core({ lite, still }: { lite: boolean; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (still || !group.current) return;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.14, 0.035);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -state.pointer.x * 0.1, 0.035);
    if (mesh.current) mesh.current.rotation.y += delta * 0.07;
  });

  return (
    <group ref={group}>
      <Float speed={still ? 0 : 0.9} rotationIntensity={still ? 0 : 0.12} floatIntensity={still ? 0 : 0.25}>
        <mesh ref={mesh}>
          <icosahedronGeometry args={[1.35, lite ? 2 : 4]} />
          <MeshTransmissionMaterial
            backside
            samples={lite ? 2 : 6}
            thickness={0.62}
            roughness={0.16}
            transmission={1}
            ior={1.2}
            chromaticAberration={lite ? 0.015 : 0.03}
            anisotropy={0.12}
            color="#c5d4ec"
            resolution={lite ? 256 : 512}
          />
        </mesh>
      </Float>
      <mesh rotation={[0.9, 0.2, -0.45]}>
        <torusGeometry args={[1.85, 0.008, 12, 160]} />
        <meshBasicMaterial color="#8faedc" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[1.2, -0.6, 0.5]}>
        <torusGeometry args={[2.08, 0.005, 10, 140]} />
        <meshBasicMaterial color="#d8e3f5" transparent opacity={0.28} />
      </mesh>
      <mesh position={[1.72, 0.75, 0.2]}>
        <sphereGeometry args={[0.07, 20, 20]} />
        <meshBasicMaterial color="#d7e6ff" />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  const reduced = useMatch("(prefers-reduced-motion: reduce)");
  const narrow = useMatch("(max-width: 800px)");
  const lite = reduced || narrow;
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.12 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <Canvas
      frameloop={reduced || !visible ? "demand" : "always"}
      camera={{ position: [0, 0.05, 6.6], fov: 38 }}
      dpr={lite ? [1, 1.2] : [1, 1.5]}
      gl={{
        antialias: !lite,
        alpha: true,
        powerPreference: lite ? "low-power" : "high-performance",
      }}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[-3, 2.4, -2]} intensity={1.15} color="#9eb6e2" />
      <pointLight position={[4, 3, 4]} intensity={lite ? 18 : 28} color="#c5d7ff" />
      <pointLight position={[-4, -2, 2]} intensity={lite ? 8 : 12} color="#718ac7" />
      <Core lite={lite} still={reduced} />
      {!lite && <Sparkles count={32} scale={6.2} size={1.1} speed={0.1} opacity={0.32} color="#d5e4ff" />}
      {!lite && <Environment preset="city" environmentIntensity={0.55} />}
    </Canvas>
  );
}
