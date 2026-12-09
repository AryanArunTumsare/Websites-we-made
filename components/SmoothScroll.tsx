"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let active = true;

    const ticker = (time: number) => {
      lenis?.raf(time * 1000);
    };

    const start = () => {
      if (lenis || motion.matches) return;
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        wheelMultiplier: 0.85,
        touchMultiplier: 1.1,
        anchors: { offset: 0 },
        stopInertiaOnNavigate: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.refresh();
    };

    const stop = () => {
      gsap.ticker.remove(ticker);
      lenis?.destroy();
      lenis = null;
      gsap.ticker.lagSmoothing(500, 33);
    };

    const sync = () => {
      if (motion.matches) stop();
      else start();
    };

    sync();

    if ("fonts" in document) {
      document.fonts.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });
    }

    motion.addEventListener("change", sync);
    const onResize = () => {
      lenis?.resize();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    return () => {
      active = false;
      motion.removeEventListener("change", sync);
      window.removeEventListener("resize", onResize);
      stop();
    };
  }, []);

  return null;
}
