"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SectionBackdropMotion() {
  useLayoutEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ctx: gsap.Context | null = null;

    const setup = () => {
      ctx?.revert();
      ctx = null;
      if (motion.matches) return;

      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".section-motif").forEach((motif) => {
          const parent = motif.closest("section");
          if (!parent) return;

          gsap.fromTo(
            motif,
            { y: -24, scale: 0.96, opacity: 0.35 },
            {
              y: 24,
              scale: 1.04,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: parent,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.75,
              },
            }
          );
        });
      });
    };

    setup();
    motion.addEventListener("change", setup);
    return () => {
      motion.removeEventListener("change", setup);
      ctx?.revert();
    };
  }, []);

  return null;
}
