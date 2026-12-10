"use client";

import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { DisciplinePreset } from "./types";

interface CrystallineCoreProps {
  preset: DisciplinePreset;
  lite: boolean;
  still: boolean;
  hovered: boolean;
}

export default function CrystallineCore({
  preset,
  lite,
  still,
  hovered,
}: CrystallineCoreProps) {
  const coreGroupRef = useRef<THREE.Group>(null);
  const nucleusRef = useRef<THREE.Mesh>(null);
  const innerShardRef = useRef<THREE.Mesh>(null);
  const latticeRef = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const nucleusMatRef = useRef<THREE.MeshPhysicalMaterial>(null);

  const targetAccent = useMemo(() => new THREE.Color(preset.accentHex), [preset.accentHex]);

  // Exact 12 vertices of an icosahedron at radius 0.78 for lattice nodes
  const latticeVertices = useMemo(() => {
    const phi = (1 + Math.sqrt(5)) / 2;
    const raw: [number, number, number][] = [
      [-1, phi, 0],
      [1, phi, 0],
      [-1, -phi, 0],
      [1, -phi, 0],
      [0, -1, phi],
      [0, 1, phi],
      [0, -1, -phi],
      [0, 1, -phi],
      [phi, 0, -1],
      [phi, 0, 1],
      [-phi, 0, -1],
      [-phi, 0, 1],
    ];
    return raw.map((v) => new THREE.Vector3(...v).normalize().multiplyScalar(0.78));
  }, []);

  useEffect(() => {
    if (!nodesRef.current) return;
    const dummy = new THREE.Object3D();
    latticeVertices.forEach((pos, idx) => {
      dummy.position.copy(pos);
      dummy.updateMatrix();
      nodesRef.current!.setMatrixAt(idx, dummy.matrix);
    });
    nodesRef.current.instanceMatrix.needsUpdate = true;
  }, [latticeVertices]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const speedMult = hovered ? 1.45 : 1.0;

    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.x = THREE.MathUtils.damp(
        coreGroupRef.current.rotation.x,
        preset.coreTilt[0],
        3.5,
        dt
      );
      coreGroupRef.current.rotation.z = THREE.MathUtils.damp(
        coreGroupRef.current.rotation.z,
        preset.coreTilt[2],
        3.5,
        dt
      );
      if (!still) {
        coreGroupRef.current.rotation.y += dt * preset.spinRate * 0.55 * speedMult;
      }
    }

    if (nucleusRef.current && !still) {
      nucleusRef.current.rotation.y -= dt * 0.34 * speedMult;
      nucleusRef.current.rotation.x += dt * 0.16 * speedMult;
    }

    if (innerShardRef.current && !still) {
      innerShardRef.current.rotation.y += dt * 0.22 * speedMult;
      innerShardRef.current.rotation.z -= dt * 0.12 * speedMult;
    }

    if (latticeRef.current && !still) {
      latticeRef.current.rotation.y -= dt * 0.11 * speedMult;
    }

    if (nucleusMatRef.current) {
      nucleusMatRef.current.emissive.lerp(targetAccent, still ? 1 : dt * 4);
      nucleusMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        nucleusMatRef.current.emissiveIntensity,
        (hovered ? 0.85 : 0.52) * preset.cobaltIntensity,
        4,
        dt
      );
    }
  });

  return (
    <Float
      speed={still ? 0 : 1.05}
      rotationIntensity={still ? 0 : 0.1}
      floatIntensity={still ? 0 : 0.22}
    >
      <group ref={coreGroupRef}>
        {/* Layer 1a: Inner muted-gold iridescent optical nucleus */}
        <mesh ref={nucleusRef}>
          <octahedronGeometry args={[0.4, 0]} />
          <meshPhysicalMaterial
            ref={nucleusMatRef}
            color="#4a361d"
            emissive="#c6a15b"
            emissiveIntensity={0.62}
            metalness={0.38}
            roughness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.05}
            iridescence={0.95}
            iridescenceIOR={1.5}
            iridescenceThicknessRange={[180, 480]}
          />
        </mesh>

        {/* Layer 1b: Counter-rotated warm-silver prism sleeve */}
        <mesh ref={innerShardRef} rotation={[Math.PI / 4, Math.PI / 6, 0]}>
          <octahedronGeometry args={[0.56, 0]} />
          <meshPhysicalMaterial
            color="#e4e5e9"
            metalness={0.18}
            roughness={0.08}
            clearcoat={1}
            iridescence={0.8}
            transparent
            opacity={0.28}
            depthWrite={false}
          />
        </mesh>

        {/* Layer 2: Precision crystalline lattice cage + instanced nodes */}
        <group ref={latticeRef}>
          <mesh>
            <icosahedronGeometry args={[0.78, 1]} />
            <meshStandardMaterial
              color="#e4e5e9"
              metalness={0.92}
              roughness={0.18}
              wireframe
              transparent
              opacity={0.34}
            />
          </mesh>
          <instancedMesh ref={nodesRef} args={[undefined, undefined, 12]}>
            <sphereGeometry args={[0.025, 12, 12]} />
            <meshStandardMaterial
              color="#f5f5f2"
              metalness={0.95}
              roughness={0.1}
              emissive="#c6a15b"
              emissiveIntensity={0.38}
            />
          </instancedMesh>
        </group>

        {/* Layer 3: Outer faceted refractive optical glass shell */}
        <mesh>
          <icosahedronGeometry args={[1.16, 1]} />
          {lite ? (
            <meshPhysicalMaterial
              color="#eceae2"
              metalness={0.04}
              roughness={0.06}
              clearcoat={1}
              clearcoatRoughness={0.04}
              iridescence={0.85}
              iridescenceIOR={1.45}
              reflectivity={1}
              transparent
              opacity={0.32}
              depthWrite={false}
            />
          ) : (
            <MeshTransmissionMaterial
              backside
              samples={6}
              resolution={512}
              thickness={0.85}
              roughness={0.05}
              transmission={1}
              ior={1.45}
              chromaticAberration={0.036}
              anisotropy={0.22}
              distortion={0.05}
              distortionScale={0.22}
              color="#f5f4ef"
              attenuationColor="#c6a15b"
              attenuationDistance={3.4}
            />
          )}
        </mesh>
      </group>
    </Float>
  );
}
