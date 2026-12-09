"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroMotion() {
  useLayoutEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let context: gsap.Context | null = null;

    const play = () => {
      context?.revert();
      context = null;
      if (motion.matches) return;

      const desktop = window.matchMedia("(min-width: 801px)").matches;
      context = gsap.context(() => {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .from(".hero-copy .eyebrow", { y: 14, opacity: 0, duration: 0.65, clearProps: "transform" })
          .from(".hero h1", { y: 28, opacity: 0, duration: 1.0, clearProps: "transform" }, "-=0.4")
          .from(
            ".hero-subtitle",
            { y: 16, opacity: 0, duration: 0.7, clearProps: "transform" },
            "-=0.58"
          )
          .from(
            ".hero-actions > *",
            { y: 12, opacity: 0, duration: 0.55, stagger: 0.08, clearProps: "transform" },
            "-=0.45"
          )
          .from(
            ".hero-scene-canvas",
            { opacity: 0, scale: 0.96, duration: 1.25, clearProps: "transform" },
            "-=0.95"
          )
          .from(
            ".instrument-controls, .scroll-cue",
            { y: 10, opacity: 0, duration: 0.65, stagger: 0.08, clearProps: "transform" },
            "-=0.55"
          );

        if (desktop) {
          gsap.fromTo(
            ".hero-scene-canvas",
            { y: 0, scale: 1 },
            {
              y: 42,
              scale: 0.96,
              immediateRender: false,
              ease: "none",
              scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: 0.85,
              },
            }
          );

          gsap.fromTo(
            ".hero-copy",
            { y: 0, opacity: 1 },
            {
              y: -26,
              opacity: 0.25,
              immediateRender: false,
              ease: "none",
              scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: 0.85,
              },
            }
          );

          gsap.fromTo(
            ".scroll-cue",
            { opacity: 1 },
            {
              opacity: 0,
              immediateRender: false,
              ease: "none",
              scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "25% top",
                scrub: true,
              },
            }
          );
        }
      });
    };

    play();
    motion.addEventListener("change", play);
    return () => {
      motion.removeEventListener("change", play);
      context?.revert();
    };
  }, []);

  return null;
}
