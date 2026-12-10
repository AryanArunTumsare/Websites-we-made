"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { createBrushedMetalTexture } from "./studioTextures";
import { DisciplinePreset } from "./types";

interface GimbalAssemblyProps {
  preset: DisciplinePreset;
  still: boolean;
  hovered: boolean;
}

const TICK_COUNT = 72;

export default function GimbalAssembly({ preset, still, hovered }: GimbalAssemblyProps) {
  const outerRef = useRef<THREE.Group>(null);
  const midRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const ticksRef = useRef<THREE.InstancedMesh>(null);
  const beaconOrbitRef = useRef<THREE.Group>(null);

  const brushedMap = useMemo(() => createBrushedMetalTexture(7), []);

  useEffect(() => {
    return () => {
      brushedMap?.dispose();
    };
  }, [brushedMap]);

  useEffect(() => {
    if (!ticksRef.current) return;
    const dummy = new THREE.Object3D();
    const radius = 1.76;

    for (let i = 0; i < TICK_COUNT; i++) {
      const angle = (i / TICK_COUNT) * Math.PI * 2;
      const isMajor = i % 6 === 0;
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      dummy.rotation.set(0, 0, angle);
      dummy.scale.set(isMajor ? 1.55 : 0.85, isMajor ? 1.3 : 0.9, 1);
      dummy.updateMatrix();
      ticksRef.current.setMatrixAt(i, dummy.matrix);
    }
    ticksRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const rate = hovered ? preset.spinRate * 1.3 : preset.spinRate;

    if (outerRef.current) {
      outerRef.current.rotation.x = THREE.MathUtils.damp(
        outerRef.current.rotation.x,
        preset.outerRing[0],
        3.2,
        dt
      );
      outerRef.current.rotation.y = THREE.MathUtils.damp(
        outerRef.current.rotation.y,
        preset.outerRing[1],
        3.2,
        dt
      );
      if (!still) {
        outerRef.current.rotation.z += dt * rate * 0.28;
      } else {
        outerRef.current.rotation.z = THREE.MathUtils.damp(
          outerRef.current.rotation.z,
          preset.outerRing[2],
          5,
          dt
        );
      }
    }

    if (midRef.current) {
      midRef.current.rotation.x = THREE.MathUtils.damp(
        midRef.current.rotation.x,
        preset.midRing[0],
        3.6,
        dt
      );
      midRef.current.rotation.y = THREE.MathUtils.damp(
        midRef.current.rotation.y,
        preset.midRing[1],
        3.6,
        dt
      );
      if (!still) {
        midRef.current.rotation.z -= dt * rate * 0.42;
      } else {
        midRef.current.rotation.z = THREE.MathUtils.damp(
          midRef.current.rotation.z,
          preset.midRing[2],
          5,
          dt
        );
      }
    }

    if (innerRef.current) {
      innerRef.current.rotation.x = THREE.MathUtils.damp(
        innerRef.current.rotation.x,
        preset.innerRing[0],
        4.0,
        dt
      );
      innerRef.current.rotation.y = THREE.MathUtils.damp(
        innerRef.current.rotation.y,
        preset.innerRing[1],
        4.0,
        dt
      );
      innerRef.current.rotation.z = THREE.MathUtils.damp(
        innerRef.current.rotation.z,
        preset.innerRing[2],
        4.0,
        dt
      );
    }

    if (beaconOrbitRef.current && !still) {
      beaconOrbitRef.current.rotation.z += dt * rate * 1.15;
    }
  });

  return (
    <group>
      {/* Outer machined dark graphite-titanium stator ring + chrome/bronze clamping collars */}
      <group ref={outerRef} rotation={preset.outerRing}>
        <mesh>
          <torusGeometry args={[2.08, 0.036, 24, 160]} />
          <meshStandardMaterial
            color="#242830"
            metalness={0.88}
            roughness={0.28}
            roughnessMap={brushedMap ?? undefined}
            bumpMap={brushedMap ?? undefined}
            bumpScale={0.004}
          />
        </mesh>
        {/* Subtle inner chrome rim trim */}
        <mesh>
          <torusGeometry args={[2.04, 0.009, 12, 160]} />
          <meshStandardMaterial color="#e4e5e9" metalness={0.96} roughness={0.12} />
        </mesh>
        {/* Machined opposition clamp collars */}
        {[0, Math.PI].map((angle, i) => (
          <group key={i} rotation={[0, 0, angle]}>
            <mesh position={[2.08, 0, 0]}>
              <boxGeometry args={[0.14, 0.085, 0.11]} />
              <meshStandardMaterial
                color="#dadce0"
                metalness={0.95}
                roughness={0.16}
                roughnessMap={brushedMap ?? undefined}
              />
            </mesh>
            <mesh position={[2.08, 0, 0]}>
              <boxGeometry args={[0.04, 0.105, 0.125]} />
              <meshStandardMaterial
                color="#c6a15b"
                emissive="#a97142"
                emissiveIntensity={0.45}
                metalness={0.65}
                roughness={0.22}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Middle brushed chrome equatorial ring with 72 instanced calibration notches */}
      <group ref={midRef} rotation={preset.midRing}>
        <mesh>
          <torusGeometry args={[1.76, 0.022, 20, 144]} />
          <meshStandardMaterial
            color="#e4e5e9"
            metalness={0.96}
            roughness={0.14}
            roughnessMap={brushedMap ?? undefined}
            bumpMap={brushedMap ?? undefined}
            bumpScale={0.003}
          />
        </mesh>
        <instancedMesh ref={ticksRef} args={[undefined, undefined, TICK_COUNT]}>
          <boxGeometry args={[0.055, 0.011, 0.05]} />
          <meshStandardMaterial color="#cfd1d6" metalness={0.92} roughness={0.18} />
        </instancedMesh>
      </group>

      {/* Inner polished silver arc + orbiting muted-gold optical beacon */}
      <group ref={innerRef} rotation={preset.innerRing}>
        <mesh>
          <torusGeometry args={[1.48, 0.012, 16, 128]} />
          <meshStandardMaterial color="#b8bac0" metalness={0.94} roughness={0.14} />
        </mesh>
        <group ref={beaconOrbitRef}>
          <mesh position={[1.48, 0, 0]}>
            <octahedronGeometry args={[0.068, 0]} />
            <meshPhysicalMaterial
              color="#c6a15b"
              emissive="#a97142"
              emissiveIntensity={0.85}
              metalness={0.45}
              roughness={0.12}
              clearcoat={1}
              iridescence={0.85}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}
