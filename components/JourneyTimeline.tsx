"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

interface Milestone {
  id: string;
  year: string;
  position: "above" | "below";
  category: string;
  title: string;
  description: string;
  detail: string;
}

const milestones: Milestone[] = [
  {
    id: "2018",
    year: "Around 2018",
    position: "below",
    category: "CONTENT & CURIOSITY",
    title: "Early content creation",
    description:
      "I started with YouTube and writing while still in school (Class X: 91.4%, Class XII: 86%).",
    detail: "YouTube · JEE qualified · CUET-UG top 1 percentile",
  },
  {
    id: "2022",
    year: "2022",
    position: "above",
    category: "PHYSICS & MATHEMATICS",
    title: "Undergraduate studies",
    description: "Began B.Sc. Physical Science (Hons.) at Hindu College, University of Delhi.",
    detail: "Hindu College · 2022–2026",
  },
  {
    id: "2024",
    year: "2024",
    position: "below",
    category: "PRODUCTS & DISTRIBUTION",
    title: "OTG adapter case study",
    description:
      "Worked on an OTG adapter case and product distribution for wired gaming earphones in Delhi.",
    detail: "Hardware & Distribution Case",
  },
  {
    id: "2025",
    year: "2025",
    position: "above",
    category: "FINANCE · AI · RESEARCH",
    title: "Finance and research",
    description:
      "Interned at Marquee Equity and Savvy Merit, built a Gemini equity tool and synthesised NiO nanoparticles.",
    detail: "IB · SMEs · AI · Nanoparticles",
  },
  {
    id: "present",
    year: "Present",
    position: "below",
    category: "POSTGRADUATE & MARKETS",
    title: "Current exploration",
    description:
      "I'm pursuing an M.Sc. in Physics and an M.A. in Economics while trading personal and proprietary accounts.",
    detail: "Physics · Economics · Trading",
  },
];

// Smooth horizontal wave inside dedicated middle track (viewBox 1200 x 100)
// Peaks at x=360 & 840 (y=24) for 'above' milestones; troughs at x=120, 600, 1080 (y=76) for 'below' milestones.
const DESKTOP_PATH =
  "M 120 76 C 240 76, 240 24, 360 24 C 480 24, 480 76, 600 76 C 720 76, 720 24, 840 24 C 960 24, 960 76, 1080 76";

export default function JourneyTimeline() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ctx: gsap.Context | null = null;

    const setup = () => {
      ctx?.revert();
      ctx = null;

      const desktopPath = section.querySelector<SVGPathElement>(".tl-desktop-progress");
      const mobilePath = section.querySelector<SVGPathElement>(".tl-mobile-progress");
      const glowOrb = section.querySelector<SVGCircleElement>(".tl-travel-orb");

      if (motion.matches) {
        if (desktopPath) {
          desktopPath.style.strokeDasharray = "none";
          desktopPath.style.strokeDashoffset = "0";
        }
        if (mobilePath) {
          mobilePath.style.strokeDasharray = "none";
          mobilePath.style.strokeDashoffset = "0";
        }
        section.querySelectorAll(".tl-track-node").forEach((n) => n.classList.add("is-glowing"));
        return;
      }

      ctx = gsap.context(() => {
        if (desktopPath) {
          const len = desktopPath.getTotalLength();
          gsap.set(desktopPath, { strokeDasharray: len, strokeDashoffset: len });

          const cols = gsap.utils.toArray<HTMLElement>(".tl-desktop-col");
          cols.forEach((col) => {
            col.querySelector(".tl-track-node")?.classList.remove("is-glowing");
          });

          const totalDuration = 1.65;
          const tl = gsap.timeline({ delay: 0.12 });

          tl.to(
            desktopPath,
            {
              strokeDashoffset: 0,
              ease: "power1.inOut",
              duration: totalDuration,
              onUpdate: function () {
                if (!glowOrb) return;
                const progress = this.progress();
                const pt = desktopPath.getPointAtLength(progress * len);
                glowOrb.setAttribute("cx", String(pt.x));
                glowOrb.setAttribute("cy", String(pt.y));
                glowOrb.style.opacity = progress > 0.01 && progress < 0.99 ? "1" : "0.75";
              },
            },
            0
          );

          cols.forEach((col, idx) => {
            const box = col.querySelector(".tl-box");
            const stem = col.querySelector(".tl-track-stem");
            const node = col.querySelector(".tl-track-node");
            const hitTime = (idx / Math.max(cols.length - 1, 1)) * (totalDuration * 0.92);

            if (node) {
              tl.add(() => {
                node.classList.add("is-glowing");
              }, hitTime);
              tl.fromTo(
                node,
                { scale: 0.55 },
                { scale: 1.38, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1 },
                hitTime
              );
            }
            if (stem) {
              tl.fromTo(
                stem,
                { scaleY: 0, opacity: 0 },
                { scaleY: 1, opacity: 1, duration: 0.2, ease: "power2.out" },
                hitTime + 0.04
              );
            }
            if (box) {
              tl.fromTo(
                box,
                { y: 8, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.28, ease: "power2.out" },
                hitTime + 0.06
              );
            }
          });
        }

        if (mobilePath) {
          const mLen = mobilePath.getTotalLength();
          gsap.set(mobilePath, { strokeDasharray: mLen, strokeDashoffset: mLen });
          gsap.to(mobilePath, {
            strokeDashoffset: 0,
            duration: 1.05,
            ease: "power2.out",
          });
        }
      }, section);
    };

    setup();
    motion.addEventListener("change", setup);
    return () => {
      motion.removeEventListener("change", setup);
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="journey-section section-pad" id="journey">
      <div className="editorial-container">
        <div className="section-topline">
          <p className="eyebrow">[00] CHRONOLOGY</p>
          <span className="mono-tag">2018 — PRESENT · MILESTONE INDEX</span>
        </div>

        <div className="journey-header">
          <h2 className="section-heading">
            A few <mark className="hl hl--lime">milestones</mark> that shaped my{" "}
            <mark className="hl hl--cyan">interests.</mark>
          </h2>
          <p className="journey-lead">
            Selected experiences across education, research, financial markets and independent
            projects.
          </p>
        </div>

        {/* Desktop: Systematic 5-column black-bordered grid with dedicated middle SVG curve track */}
        <div className="tl-systematic-desktop">
          <svg
            className="tl-wave-svg"
            viewBox="0 0 1200 100"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <filter id="orb-glow" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path d={DESKTOP_PATH} stroke="var(--line-subtle)" strokeWidth="1.6" />
            <path
              className="tl-desktop-progress"
              d={DESKTOP_PATH}
              stroke="#00a8bd"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle
              className="tl-travel-orb"
              cx="120"
              cy="76"
              r="5.5"
              fill="#d1fa17"
              filter="url(#orb-glow)"
            />
          </svg>

          <ol className="tl-systematic-grid">
            {milestones.map((m) => (
              <li key={m.id} className={`tl-desktop-col tl-desktop-col--${m.position}`}>
                <div className="tl-slot-top">
                  {m.position === "above" ? (
                    <article className="tl-box">
                      <span className="tl-year">{m.year}</span>
                      <span className="mono-label">{m.category}</span>
                      <h3>{m.title}</h3>
                      <p>{m.description}</p>
                      <span className="tl-detail">{m.detail}</span>
                    </article>
                  ) : null}
                </div>

                <div className="tl-track-band" aria-hidden="true">
                  <span className="tl-track-stem" />
                  <span className="tl-track-node" />
                </div>

                <div className="tl-slot-bottom">
                  {m.position === "below" ? (
                    <article className="tl-box">
                      <span className="tl-year">{m.year}</span>
                      <span className="mono-label">{m.category}</span>
                      <h3>{m.title}</h3>
                      <p>{m.description}</p>
                      <span className="tl-detail">{m.detail}</span>
                    </article>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Tablet & Mobile: Systematic black-bordered boxes along vertical cyan line */}
        <div className="tl-mobile-wrap">
          <svg
            className="tl-mobile-svg"
            viewBox="0 0 28 800"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M 14 10 L 14 790" stroke="var(--line-subtle)" strokeWidth="1.5" />
            <path
              className="tl-mobile-progress"
              d="M 14 10 L 14 790"
              stroke="#00a8bd"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>

          <ol className="tl-mobile-list">
            {milestones.map((m) => (
              <li key={m.id} className="tl-mobile-item is-active">
                <span className="tl-mobile-node" aria-hidden="true" />
                <article className="tl-box">
                  <span className="tl-year">{m.year}</span>
                  <span className="mono-label">{m.category}</span>
                  <h3>{m.title}</h3>
                  <p>{m.description}</p>
                  <span className="tl-detail">{m.detail}</span>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
