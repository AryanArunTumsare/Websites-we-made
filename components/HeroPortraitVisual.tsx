"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Hero3DAccent = dynamic(() => import("./Hero3DAccent"), {
  ssr: false,
  loading: () => <div className="hero-3d-stage hero-3d-placeholder" aria-hidden="true" />,
});

export default function HeroPortraitVisual() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const sync = () => {
      setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    };
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="hero-portrait-card">
      <div className="hero-portrait-glow" aria-hidden="true" />
      <Hero3DAccent topic={theme === "dark" ? "AI" : "physics"} theme={theme} />
      <img
        src="/images/aryan-avatar.png"
        width={864}
        height={1152}
        alt="Illustrated portrait of Aryan Arun Tumsare"
        loading="eager"
        decoding="async"
        fetchPriority="high"
        className="hero-portrait-img"
      />
    </div>
  );
}
