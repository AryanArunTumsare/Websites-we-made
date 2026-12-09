"use client";

import { Canvas } from "@react-three/fiber";
import React, { Component, ReactNode, Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import CalibratedInstrument from "./instrument/CalibratedInstrument";
import { DISCIPLINES, DisciplineId } from "./instrument/types";

export interface HeroSceneProps {
  discipline?: DisciplineId;
  onDisciplineChange?: (discipline: DisciplineId) => void;
  showControls?: boolean;
  className?: string;
}

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia(query);
    setMatches(media.matches);
    const onChange = () => setMatches(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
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

function InstrumentFallback() {
  return (
    <div className="instrument-fallback" role="img" aria-label="Calibrated synthesis optical emblem">
      <div className="instrument-fallback-ring instrument-fallback-ring--outer" />
      <div className="instrument-fallback-ring instrument-fallback-ring--inner" />
      <div className="instrument-fallback-core" />
    </div>
  );
}

export default function HeroScene({
  discipline: controlledDiscipline,
  onDisciplineChange,
  showControls = true,
  className,
}: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);

  const [internalDiscipline, setInternalDiscipline] = useState<DisciplineId>("technology");
  const activeDiscipline = controlledDiscipline ?? internalDiscipline;

  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const narrow = useMediaQuery("(max-width: 800px)");
  const lite = reduced || narrow;

  const [visible, setVisible] = useState(true);
  const [webglReady, setWebglReady] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setWebglReady(checkWebGLSupport());
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSelectDiscipline = (id: DisciplineId) => {
    if (onDisciplineChange) onDisciplineChange(id);
    else setInternalDiscipline(id);
  };

  const handlePillPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = pillRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const fallbackUI = <InstrumentFallback />;

  return (
    <div ref={containerRef} className={className ? `hero-scene-shell ${className}` : "hero-scene-shell"}>
      <div className="hero-scene-canvas" aria-hidden="true">
        {!webglReady || contextLost ? (
          fallbackUI
        ) : (
          <SceneErrorBoundary fallback={fallbackUI}>
            <Canvas
              frameloop={reduced || !visible ? "demand" : "always"}
              camera={{ position: [0, 0.06, narrow ? 7.2 : 6.7], fov: 38 }}
              dpr={lite ? [1, 1.5] : [1, 1.75]}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: lite ? "low-power" : "high-performance",
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.08,
              }}
              onCreated={({ gl }) => {
                const canvas = gl.domElement;
                canvas.addEventListener("webglcontextlost", (e) => {
                  e.preventDefault();
                  setContextLost(true);
                });
                canvas.addEventListener("webglcontextrestored", () => {
                  setContextLost(false);
                });
              }}
              style={{ touchAction: "pan-y" }}
            >
              <Suspense fallback={null}>
                <CalibratedInstrument
                  discipline={activeDiscipline}
                  lite={lite}
                  still={reduced}
                />
              </Suspense>
            </Canvas>
          </SceneErrorBoundary>
        )}
      </div>

      {showControls && (
        <div
          ref={pillRef}
          className="instrument-controls liquid-glass liquid-glass--dark liquid-glass-pill liquid-glass-interactive"
          role="group"
          aria-label="Instrument discipline focus"
          onPointerMove={handlePillPointerMove}
        >
          {DISCIPLINES.map((item) => {
            const isActive = item.id === activeDiscipline;
            return (
              <button
                key={item.id}
                type="button"
                className={isActive ? "instrument-lens-btn is-active" : "instrument-lens-btn"}
                aria-pressed={isActive}
                onClick={() => handleSelectDiscipline(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
