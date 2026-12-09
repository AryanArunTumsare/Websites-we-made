"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroMotion() {
  useEffect(() => {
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
          .from(".hero-meta span", { y: 12, opacity: 0, duration: 0.7, stagger: 0.1 })
          .from(".hero-copy .eyebrow", { y: 16, opacity: 0, duration: 0.65 }, "-=0.4")
          .from(".hero h1", { y: 32, opacity: 0, duration: 1.05 }, "-=0.42")
          .from(".hero-subtitle", { y: 16, opacity: 0, duration: 0.7 }, "-=0.58")
          .from(".hero-actions > *", { y: 12, opacity: 0, duration: 0.55, stagger: 0.08 }, "-=0.42")
          .from(".hero-scene", { opacity: 0, scale: 0.96, duration: 1.35 }, "-=1.1")
          .from(".hero-index, .scroll-cue", { opacity: 0, duration: 0.7 }, "-=0.55");

        if (desktop) {
          gsap.to(".hero-scene", {
            y: 64,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: 0.85,
            },
          });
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
