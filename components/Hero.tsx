"use client";

import dynamic from "next/dynamic";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="scene-loading" role="status" aria-label="Loading visual">
      <div className="loading-orb" />
    </div>
  ),
});

export default function Hero() {
  return (
    <section className="hero" id="top" data-surface="dark">
      <div className="hero-gridlines" aria-hidden="true" />

      {/* Full-viewport 3D stage */}
      <div className="hero-scene">
        <HeroScene />
      </div>

      {/* Foreground editorial layer */}
      <div className="hero-inner editorial-container">
        <div className="hero-copy">
          <p className="eyebrow">TECHNOLOGY · AI · FINANCE · RESEARCH</p>
          <h1>
            Curious by
            <br />
            <span>nature.</span> Driven
            <br />
            to <em>build.</em>
          </h1>
          <p className="hero-subtitle">
            I explore ideas at the intersection of technology, artificial intelligence, finance and
            scientific research.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              EXPLORE SELECTED WORK <ArrowUpRight size={16} />
            </a>
            <a href="#about" className="button-quiet">
              ABOUT <ArrowDown size={15} />
            </a>
          </div>
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span /> SCROLL TO EXPLORE
      </div>
    </section>
  );
}
