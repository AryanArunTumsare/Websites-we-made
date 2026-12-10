"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";

export default function HeroMotion() {
  useLayoutEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let context: gsap.Context | null = null;
    let cleanupPointer: (() => void) | null = null;

    const play = () => {
      cleanupPointer?.();
      cleanupPointer = null;
      context?.revert();
      context = null;
      if (motion.matches) return;

      const desktop = window.matchMedia("(min-width: 801px)").matches;
      context = gsap.context(() => {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .from(".hero-wordmark", { y: 14, opacity: 0, duration: 0.85, clearProps: "transform" })
          .from(
            ".hero-avatar-stage",
            { y: 16, opacity: 0, duration: 0.9, clearProps: "transform" },
            "-=0.6"
          )
          .from(
            ".hero-editorial .eyebrow",
            { y: 10, opacity: 0, duration: 0.5, clearProps: "transform" },
            "-=0.65"
          )
          .from(
            ".hero-editorial h1",
            { y: 16, opacity: 0, duration: 0.7, clearProps: "transform" },
            "-=0.4"
          )
          .from(
            ".hero-subtitle",
            { y: 12, opacity: 0, duration: 0.55, clearProps: "transform" },
            "-=0.45"
          )
          .from(
            ".hero-actions > *",
            { y: 10, opacity: 0, duration: 0.45, stagger: 0.06, clearProps: "transform" },
            "-=0.35"
          )
          .from(
            ".hero-side-panel",
            { y: 12, opacity: 0, duration: 0.6, clearProps: "transform" },
            "-=0.45"
          );

        if (desktop) {
          const heroEl = document.querySelector<HTMLElement>(".hero-frame");
          const avatarEl = document.querySelector<HTMLElement>(".hero-avatar-parallax");
          if (heroEl && avatarEl) {
            const moveX = gsap.quickTo(avatarEl, "x", { duration: 0.9, ease: "power2.out" });
            const moveY = gsap.quickTo(avatarEl, "y", { duration: 0.9, ease: "power2.out" });

            const onPointerMove = (e: PointerEvent) => {
              const rect = heroEl.getBoundingClientRect();
              const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
              const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
              moveX(-nx * 7);
              moveY(-ny * 4);
            };

            const onPointerLeave = () => {
              moveX(0);
              moveY(0);
            };

            heroEl.addEventListener("pointermove", onPointerMove, { passive: true });
            heroEl.addEventListener("pointerleave", onPointerLeave, { passive: true });
            cleanupPointer = () => {
              heroEl.removeEventListener("pointermove", onPointerMove);
              heroEl.removeEventListener("pointerleave", onPointerLeave);
            };
          }
        }
      });
    };

    play();
    motion.addEventListener("change", play);
    return () => {
      motion.removeEventListener("change", play);
      cleanupPointer?.();
      context?.revert();
    };
  }, []);

  return null;
}
