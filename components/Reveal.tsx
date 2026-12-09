"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation: gsap.core.Tween | null = null;

    const sync = () => {
      animation?.scrollTrigger?.kill();
      animation?.kill();
      animation = null;

      if (motion.matches) {
        gsap.set(element, { clearProps: "transform,opacity,willChange" });
        return;
      }

      animation = gsap.fromTo(
        element,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform,willChange",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        }
      );
    };

    sync();
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      animation?.scrollTrigger?.kill();
      animation?.kill();
    };
  }, []);

  return (
    <div ref={ref} className="reveal">
      {children}
    </div>
  );
}
