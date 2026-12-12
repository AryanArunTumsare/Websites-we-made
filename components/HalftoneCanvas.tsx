"use client";

import { useEffect, useRef } from "react";

export default function HalftoneCanvas({
  variant = "cyan",
  theme = "light",
  className = "halftone-canvas",
}: {
  variant?: "cyan" | "violet";
  theme?: "light" | "dark";
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animId = 0;
    let pointerX = 0.72;
    let pointerY = 0.42;
    let targetX = 0.72;
    let targetY = 0.42;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetX = (e.clientX - rect.left) / rect.width;
      targetY = (e.clientY - rect.top) / rect.height;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const drawFrame = (timeMs: number) => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;

      pointerX += (targetX - pointerX) * 0.08;
      pointerY += (targetY - pointerY) * 0.08;

      ctx.clearRect(0, 0, w, h);

      const step = w < 640 ? 18 : 16;
      const t = timeMs * 0.0014;
      const cols = Math.ceil(w / step);
      const rows = Math.ceil(h / step);
      const isDark = theme === "dark";

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const x = c * step;
          const y = r * step;
          const nx = x / Math.max(w, 1);
          const ny = y / Math.max(h, 1);

          const dx = nx - pointerX;
          const dy = ny - pointerY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const wave =
            Math.sin(c * 0.28 + t) * Math.cos(r * 0.24 - t * 0.8) * 0.5 +
            Math.sin(dist * 11 - t * 2.2) * 0.5;
          const proximity = Math.max(0, 1 - dist * 2.1);

          const intensity = Math.max(0, wave * 0.45 + proximity * 0.85);
          if (intensity < 0.18) continue;

          const size = Math.min(step * 0.72, 2.2 + intensity * (step * 0.42));

          if (variant === "violet") {
            ctx.fillStyle =
              proximity > 0.42
                ? `rgba(209, 250, 23, ${Math.min(isDark ? 0.65 : 0.85, intensity * 0.65)})`
                : `rgba(124, 92, 255, ${Math.min(isDark ? 0.5 : 0.55, intensity * 0.45)})`;
          } else {
            ctx.fillStyle =
              proximity > 0.5
                ? `rgba(0, 213, 229, ${Math.min(isDark ? 0.42 : 0.65, intensity * 0.52)})`
                : `rgba(0, 232, 255, ${Math.min(isDark ? 0.28 : 0.45, intensity * 0.34)})`;
          }

          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }

      if (!motionQuery.matches) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    if (motionQuery.matches) {
      drawFrame(0);
    } else {
      animId = window.requestAnimationFrame(drawFrame);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [variant, theme]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
