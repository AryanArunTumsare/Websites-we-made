"use client";

import dynamic from "next/dynamic";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="scene-loading" role="status" aria-label="Loading visual">
      <div className="loading-orb" />
    </div>
  )
});

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-gridlines" aria-hidden="true" />
      <div className="hero-meta"><span>INDEPENDENT THINKER / BUILDER</span><span>BASED IN INDIA · IST</span></div>
      <div className="hero-copy">
        <p className="eyebrow">TECHNOLOGY&nbsp; × &nbsp;INTELLIGENCE&nbsp; × &nbsp;CAPITAL</p>
        <h1>Curious by<br /><span>nature.</span> Driven<br />to <em>build.</em></h1>
        <p className="hero-subtitle">I explore ideas at the intersection of technology, AI, finance and scientific research.</p>
        <div className="hero-actions">
          <a href="#projects" className="button-primary">EXPLORE MY WORK <ArrowUpRight size={16} /></a>
          <a href="#about" className="button-quiet">MORE ABOUT ME <ArrowDown size={15} /></a>
        </div>
      </div>
      <div className="hero-scene" aria-hidden="true"><HeroScene /></div>
      <div className="hero-index"><span>FIG. 001</span><span>AN EXPLORATION IN FORM & MOTION</span></div>
      <div className="scroll-cue"><span /> SCROLL TO EXPLORE</div>
    </section>
  );
}
