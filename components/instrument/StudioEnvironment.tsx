"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

interface StudioEnvironmentProps {
  accentHex: string;
  cobaltIntensity: number;
  still: boolean;
  offsetX?: number;
  offsetY?: number;
  haloScale?: number;
}

const haloVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const haloFragmentShader = /* glsl */ `
  uniform vec3 uAccent;
  uniform float uIntensity;
  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    float dist = length(centered);
    float falloff = pow(clamp(1.0 - dist, 0.0, 1.0), 2.8);
    float core = exp(-dist * dist * 6.5);
    vec3 color = mix(vec3(0.68, 0.69, 0.72), uAccent, 0.72);
    float alpha = (core * 0.14 + falloff * 0.08) * falloff * uIntensity;
    float dither = (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
    alpha = max(0.0, alpha + dither * smoothstep(0.0, 0.012, alpha));
    gl_FragColor = vec4(color, alpha);
  }
`;

export default function StudioEnvironment({
  accentHex,
  cobaltIntensity,
  still,
  offsetX = 0,
  offsetY = 0,
  haloScale = 7.6,
}: StudioEnvironmentProps) {
  const cursorLightRef = useRef<THREE.PointLight>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const targetColor = useMemo(() => new THREE.Color(accentHex), [accentHex]);

  const haloUniforms = useMemo(
    () => ({
      uAccent: { value: new THREE.Color("#c6a15b") },
      uIntensity: { value: 1.0 },
    }),
    []
  );

  const haloMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: haloVertexShader,
        fragmentShader: haloFragmentShader,
        uniforms: haloUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [haloUniforms]
  );

  useEffect(() => {
    return () => {
      haloMaterial.dispose();
    };
  }, [haloMaterial]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    haloUniforms.uAccent.value.lerp(targetColor, still ? 1 : dt * 4);
    haloUniforms.uIntensity.value = THREE.MathUtils.damp(
      haloUniforms.uIntensity.value,
      cobaltIntensity,
      4,
      dt
    );

    if (haloRef.current) {
      haloRef.current.position.x = THREE.MathUtils.damp(
        haloRef.current.position.x,
        offsetX,
        5,
        dt
      );
      haloRef.current.position.y = THREE.MathUtils.damp(
        haloRef.current.position.y,
        offsetY,
        5,
        dt
      );
    }

    if (cursorLightRef.current && !still) {
      cursorLightRef.current.position.x = THREE.MathUtils.damp(
        cursorLightRef.current.position.x,
        offsetX + 2.4 + state.pointer.x * 2.8,
        5,
        dt
      );
      cursorLightRef.current.position.y = THREE.MathUtils.damp(
        cursorLightRef.current.position.y,
        offsetY + 1.8 + state.pointer.y * 2.4,
        5,
        dt
      );
    }
  });

  return (
    <>
      <Environment resolution={256} frames={1} environmentIntensity={0.95}>
        {/* Overhead warm-white studio softbox */}
        <Lightformer
          form="rect"
          color="#f5f5f2"
          intensity={3.6}
          position={[0, 6, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 4, 1]}
        />
        {/* Left chrome specular strip */}
        <Lightformer
          form="rect"
          color="#e4e5e9"
          intensity={4.5}
          position={[-6, 1.5, 2.2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8, 1.3, 1]}
        />
        {/* Right muted-gold optical kicker */}
        <Lightformer
          form="rect"
          color="#c6a15b"
          intensity={3.8}
          position={[5.8, -0.8, 1.6]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[7, 2.4, 1]}
        />
        {/* Rear champagne-silver halo ring */}
        <Lightformer
          form="ring"
          color="#d7b779"
          intensity={2.1}
          position={[0, 1.5, -6]}
          scale={5.2}
        />
        {/* Subtle lower bronze-silver bounce */}
        <Lightformer
          form="rect"
          color="#a6a8ae"
          intensity={1.15}
          position={[0, -5.5, 2]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[10, 5, 1]}
        />
      </Environment>

      <ambientLight intensity={0.26} color="#e8e8e4" />
      <directionalLight position={[3.8, 5.2, 5.2]} intensity={1.7} color="#f5f5f2" />
      <directionalLight position={[-4.5, 2.8, 3.6]} intensity={1.0} color="#e4e5e9" />
      <directionalLight position={[-4.5, 2.0, -3.5]} intensity={1.35} color="#c6a15b" />
      {/* Subtle bronze-gold rim light */}
      <pointLight
        position={[3.8, 1.4, -2.0]}
        intensity={14}
        distance={14}
        decay={2}
        color="#c6a15b"
      />
      <pointLight
        ref={cursorLightRef}
        position={[2.4, 1.8, 4.4]}
        intensity={20}
        distance={16}
        decay={2}
        color="#f5f5f2"
      />
      <pointLight
        position={[-3.4, -2.2, 2.8]}
        intensity={10}
        distance={14}
        decay={2}
        color="#a97142"
      />

      {/* Atmospheric studio halo behind the instrument */}
      <mesh
        ref={haloRef}
        position={[offsetX, offsetY, -4.8]}
        scale={[haloScale, haloScale, 1]}
        material={haloMaterial}
      >
        <planeGeometry args={[1, 1]} />
      </mesh>
    </>
  );
}
