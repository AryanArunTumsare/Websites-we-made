"use client";

import { AnimatePresence, motion } from "motion/react";
import { Atom, Code2, Compass, Cpu, Layers, LineChart, Sparkles, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import type { HeroFocusTopic } from "./Hero3DAccent";

interface PillOption {
  label: string;
  Icon: typeof Atom;
  tone: "cyan" | "lime" | "slate";
}

const exploreOptions: (PillOption & { label: HeroFocusTopic })[] = [
  { label: "physics", Icon: Atom, tone: "cyan" },
  { label: "markets", Icon: TrendingUp, tone: "lime" },
  { label: "software", Icon: Code2, tone: "slate" },
  { label: "AI", Icon: Sparkles, tone: "cyan" },
];

const analyseOptions: PillOption[] = [
  { label: "startups", Icon: Compass, tone: "slate" },
  { label: "SMEs", Icon: LineChart, tone: "cyan" },
  { label: "systems", Icon: Layers, tone: "lime" },
];

const buildOptions: PillOption[] = [
  { label: "research tools", Icon: Cpu, tone: "cyan" },
  { label: "workflows", Icon: Layers, tone: "slate" },
  { label: "initiatives", Icon: Sparkles, tone: "lime" },
];

function MorphPill({
  options,
  index,
  onCycle,
  ariaLabel,
}: {
  options: PillOption[];
  index: number;
  onCycle: () => void;
  ariaLabel: string;
}) {
  const current = options[index % options.length];
  const { Icon, label, tone } = current;

  return (
    <motion.button
      type="button"
      layout
      onClick={onCycle}
      aria-label={`${ariaLabel}: ${label}. Click to cycle`}
      className={`morph-pill morph-pill--${tone}`}
      transition={{ layout: { type: "spring", stiffness: 420, damping: 32 } }}
      whileTap={{ scale: 0.96 }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={label}
          className="morph-pill-inner"
          initial={{ y: 10, opacity: 0, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -10, opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="morph-pill-icon" aria-hidden="true">
            <Icon size={14} strokeWidth={2} />
          </span>
          <span>{label}</span>
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

export default function GraphicalPillSentence({
  onExploreChange,
}: {
  onExploreChange?: (topic: HeroFocusTopic) => void;
}) {
  const [exploreIdx, setExploreIdx] = useState(0);
  const [analyseIdx, setAnalyseIdx] = useState(0);
  const [buildIdx, setBuildIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    onExploreChange?.(exploreOptions[exploreIdx].label);
  }, [exploreIdx, onExploreChange]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches || paused) return;

    let step = 0;
    const interval = window.setInterval(() => {
      step = (step + 1) % 3;
      if (step === 0) setExploreIdx((v) => (v + 1) % exploreOptions.length);
      if (step === 1) setAnalyseIdx((v) => (v + 1) % analyseOptions.length);
      if (step === 2) setBuildIdx((v) => (v + 1) % buildOptions.length);
    }, 2400);

    return () => window.clearInterval(interval);
  }, [paused]);

  return (
    <p
      className="graphical-sentence"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span>I explore</span>{" "}
      <MorphPill
        options={exploreOptions}
        index={exploreIdx}
        onCycle={() => setExploreIdx((v) => (v + 1) % exploreOptions.length)}
        ariaLabel="Area of exploration"
      />{" "}
      <span>, analyse</span>{" "}
      <MorphPill
        options={analyseOptions}
        index={analyseIdx}
        onCycle={() => setAnalyseIdx((v) => (v + 1) % analyseOptions.length)}
        ariaLabel="Focus of analysis"
      />{" "}
      <span>, and build</span>{" "}
      <MorphPill
        options={buildOptions}
        index={buildIdx}
        onCycle={() => setBuildIdx((v) => (v + 1) % buildOptions.length)}
        ariaLabel="What I build"
      />
      <span>.</span>
    </p>
  );
}
