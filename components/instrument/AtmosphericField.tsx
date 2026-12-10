"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { DisciplinePreset } from "./types";

interface AtmosphericFieldProps {
  preset: DisciplinePreset;
  lite: boolean;
  still: boolean;
}

const vertexShader = /* glsl */ `
  attribute vec3 aPosAi;
  attribute vec3 aPosFinance;
  attribute vec3 aPosPhysics;
  attribute float aScale;
  attribute float aColorMix;

  uniform vec4 uWeights;
  uniform float uTime;
  uniform float uPixelRatio;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vec3 blended =
      position * uWeights.x +
      aPosAi * uWeights.y +
      aPosFinance * uWeights.z +
      aPosPhysics * uWeights.w;

    float drift = sin(uTime * 0.55 + aScale * 14.0) * 0.045;
    blended.y += drift;

    vec4 mvPosition = modelViewMatrix * vec4(blended, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp((aScale * 24.0 * uPixelRatio) / -mvPosition.z, 2.0, 14.0);

    vColorMix = aColorMix;
    vAlpha = 0.35 + 0.35 * sin(uTime * 0.8 + aScale * 20.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uAccent;
  varying float vColorMix;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float glow = smoothstep(0.5, 0.04, d);
    vec3 silver = vec3(0.86, 0.87, 0.89);
    vec3 col = mix(silver, uAccent, vColorMix);
    gl_FragColor = vec4(col, glow * glow * vAlpha);
  }
`;

export default function AtmosphericField({
  preset,
  lite,
  still,
}: AtmosphericFieldProps) {
  const count = lite ? 84 : 144;
  const targetColor = useMemo(() => new THREE.Color(preset.accentHex), [preset.accentHex]);

  const { geometry, material, uniforms } = useMemo(() => {
    const posTech = new Float32Array(count * 3);
    const posAi = new Float32Array(count * 3);
    const posFinance = new Float32Array(count * 3);
    const posPhysics = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const colorMix = new Float32Array(count);

    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const gridSide = Math.ceil(Math.cbrt(count));
    const spacing = 4.2 / Math.max(gridSide - 1, 1);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const t = (i / count) * Math.PI * 2;

      // 1. Technology: structured orbital shell + equatorial band
      const techRadius = 2.35 + rand() * 0.9;
      const techPhi = Math.acos(2 * rand() - 1);
      posTech[i3] = techRadius * Math.sin(techPhi) * Math.cos(t * 2.0);
      posTech[i3 + 1] = techRadius * Math.cos(techPhi) * 0.58;
      posTech[i3 + 2] = techRadius * Math.sin(techPhi) * Math.sin(t * 2.0);

      // 2. AI: dual-shell neural cluster nodes
      const cluster = i % 3;
      const clusterAngle = (cluster / 3) * Math.PI * 2;
      const clusterR = 1.9 + (i % 5) * 0.28;
      const nodePhi = rand() * Math.PI * 2;
      posAi[i3] = Math.cos(clusterAngle) * 0.85 + Math.cos(nodePhi) * clusterR * 0.72;
      posAi[i3 + 1] = (rand() - 0.5) * 2.4;
      posAi[i3 + 2] = Math.sin(clusterAngle) * 0.85 + Math.sin(nodePhi) * clusterR * 0.72;

      // 3. Finance: calibrated twin equilibrium rings
      const planeOffset = i % 2 === 0 ? 0.34 : -0.34;
      const finRadius = 1.65 + (i % 4) * 0.42;
      posFinance[i3] = Math.cos(t * 3.0) * finRadius;
      posFinance[i3 + 1] = planeOffset + (rand() - 0.5) * 0.12;
      posFinance[i3 + 2] = Math.sin(t * 3.0) * finRadius;

      // 4. Physics: 3D crystalline cubic lattice
      const gx = i % gridSide;
      const gy = Math.floor(i / gridSide) % gridSide;
      const gz = Math.floor(i / (gridSide * gridSide)) % gridSide;
      const lx = (gx - (gridSide - 1) / 2) * spacing;
      const ly = (gy - (gridSide - 1) / 2) * spacing;
      const lz = (gz - (gridSide - 1) / 2) * spacing;
      const pushOut = Math.hypot(lx, ly, lz) < 1.35 ? 1.55 : 1.0;
      posPhysics[i3] = lx * pushOut;
      posPhysics[i3 + 1] = ly * pushOut;
      posPhysics[i3 + 2] = lz * pushOut;

      scales[i] = 0.65 + rand() * 0.95;
      colorMix[i] = rand() > 0.45 ? 0.85 : 0.15;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(posTech, 3));
    geo.setAttribute("aPosAi", new THREE.BufferAttribute(posAi, 3));
    geo.setAttribute("aPosFinance", new THREE.BufferAttribute(posFinance, 3));
    geo.setAttribute("aPosPhysics", new THREE.BufferAttribute(posPhysics, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aColorMix", new THREE.BufferAttribute(colorMix, 1));

    const uni = {
      uWeights: { value: new THREE.Vector4(1, 0, 0, 0) },
      uTime: { value: 0 },
      uPixelRatio: { value: 1.5 },
      uAccent: { value: new THREE.Color("#c6a15b") },
    };

    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: uni,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    return { geometry: geo, material: mat, uniforms: uni };
  }, [count]);

  const timeRef = useRef(0);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    uniforms.uPixelRatio.value = state.gl.getPixelRatio();
    uniforms.uAccent.value.lerp(targetColor, still ? 1 : dt * 4);

    if (!still) {
      timeRef.current += dt;
      uniforms.uTime.value = timeRef.current;
    }

    const dampFactor = still ? 12 : 4.2;
    uniforms.uWeights.value.x = THREE.MathUtils.damp(
      uniforms.uWeights.value.x,
      preset.weights[0],
      dampFactor,
      dt
    );
    uniforms.uWeights.value.y = THREE.MathUtils.damp(
      uniforms.uWeights.value.y,
      preset.weights[1],
      dampFactor,
      dt
    );
    uniforms.uWeights.value.z = THREE.MathUtils.damp(
      uniforms.uWeights.value.z,
      preset.weights[2],
      dampFactor,
      dt
    );
    uniforms.uWeights.value.w = THREE.MathUtils.damp(
      uniforms.uWeights.value.w,
      preset.weights[3],
      dampFactor,
      dt
    );
  });

  return <points geometry={geometry} material={material} frustumCulled={false} />;
}
