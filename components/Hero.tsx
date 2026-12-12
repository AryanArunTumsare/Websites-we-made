"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import GraphicalPillSentence from "./GraphicalPillSentence";
import HalftoneCanvas from "./HalftoneCanvas";
import type { HeroFocusTopic } from "./Hero3DAccent";
import type { PageId } from "./MacDock";

const Hero3DAccent = dynamic(() => import("./Hero3DAccent"), {
  ssr: false,
  loading: () => <div className="hero-3d-stage hero-3d-placeholder" aria-hidden="true" />,
});

export default function Hero({
  onNavigate,
  theme,
}: {
  onNavigate: (page: PageId) => void;
  theme: "light" | "dark";
}) {
  const [heroTopic, setHeroTopic] = useState<HeroFocusTopic>("physics");
  const stageRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 120, damping: 22 });
  const y = useSpring(rawY, { stiffness: 120, damping: 22 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const onMove = (event: PointerEvent) => {
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = (event.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width, 1);
      const ny = (event.clientY - (rect.top + rect.height / 2)) / Math.max(rect.height, 1);
      rawX.set(Math.max(-1, Math.min(1, nx)) * 10);
      rawY.set(Math.max(-1, Math.min(1, ny)) * 8);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [rawX, rawY]);

  return (
    <section className="hero-clean" id="top" data-surface="light">
      <div className="hero-halftone-layer">
        <HalftoneCanvas variant="cyan" theme={theme} />
      </div>

      <div className="editorial-container hero-shell-wrap">
        {/* Video-inspired black-divided monospace telemetry strip */}
        <div className="hero-telemetry-bar" aria-label="Portfolio session metadata">
          <div className="telemetry-cell">
            <span className="telemetry-key">BASE</span>
            <span className="telemetry-val">NEW DELHI · HINDU COLLEGE, DU</span>
          </div>
          <div className="telemetry-cell">
            <span className="telemetry-key">FOCUS</span>
            <span className="telemetry-val">PHYSICS · FINANCE · AI</span>
          </div>
          <div className="telemetry-cell">
            <span className="telemetry-key">STATUS //</span>
            <span className="telemetry-val telemetry-val--live">PORTFOLIO 2026 ACTIVE</span>
          </div>
        </div>

        <div className="hero-clean-grid">
          {/* Left: Multi-Highlighted Title, Graphical Pill Morph & Foundation */}
          <motion.div
            className="hero-left-col"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-kicker-row">
              <span className="hero-status-pill">
                <span className="hero-status-dot" aria-hidden="true" />
                <span>PORTFOLIO // VERIFIED</span>
              </span>
              <p className="eyebrow hero-eyebrow-inline">
                I study systems. I analyse markets. I build tools.
              </p>
            </div>

            <h1 className="hero-title">
              Physics in <mark className="hl hl--lime">perspective.</mark> Markets in{" "}
              <mark className="hl hl--cyan">focus.</mark> Technology in{" "}
              <mark className="hl hl--violet">practice.</mark>
            </h1>

            <GraphicalPillSentence onExploreChange={setHeroTopic} />

            <p className="hero-subtitle-clean">
              I explore how physics, financial markets, software and AI connect, and I turn
              first-principles thinking into measurable work.
            </p>

            <div className="hero-foundation-strip">
              <span className="mono-label">ACADEMIC FOUNDATION</span>
              <p className="hero-foundation-title">
                B.Sc. Physical Science (Hons.), Hindu College, University of Delhi
              </p>
              <p className="hero-foundation-meta">
                2022–2026 · Now pursuing an M.Sc. in Physics and an M.A. in Economics
              </p>
            </div>

            <div className="hero-actions-clean">
              <button
                type="button"
                onClick={() => onNavigate("journey")}
                className="btn-primary-dark"
              >
                <span>EXPLORE JOURNEY</span>
                <ArrowDown size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("startup")}
                className="btn-secondary-glass"
              >
                <span>STARTUP</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("about")}
                className="btn-secondary-glass"
              >
                <span>ABOUT</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-glass"
              >
                <FileText size={14} aria-hidden="true" />
                <span>RESUME (PDF)</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Crisp Black-Bordered Avatar Frame */}
          <motion.div
            ref={stageRef}
            className="hero-right-col"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-avatar-card">
              <div className="hero-avatar-backdrop" aria-hidden="true" />
              <Hero3DAccent topic={heroTopic} theme={theme} />
              <div className="hero-3d-badge" aria-hidden="true">
                <span className="mono-label">FOCUS //</span>
                <span>{heroTopic.toUpperCase()}</span>
              </div>
              <motion.div className="hero-avatar-motion" style={{ x, y }}>
                <Image
                  src="/images/aryan-avatar.png"
                  alt="Illustration of Aryan Arun Tumsare"
                  width={864}
                  height={1152}
                  priority
                  unoptimized
                  className="hero-avatar-clean-img"
                />
              </motion.div>
              <div className="hero-avatar-caption">
                <span className="mono-label">DOSSIER // 01</span>
                <span className="hero-caption-name">Aryan Arun Tumsare</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
