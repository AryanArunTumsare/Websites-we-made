"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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
      "Started YouTube and writing experiments alongside schooling (Class X 91.4%, XII 86%).",
    detail: "YouTube · JEE · CUET-UG Top 1%ile",
  },
  {
    id: "2022",
    year: "2022",
    position: "above",
    category: "PHYSICS & MATHEMATICS",
    title: "Undergraduate studies",
    description:
      "Began B.Sc. Physical Science (Hons.) at Hindu College, University of Delhi.",
    detail: "Hindu College · 2022–2026",
  },
  {
    id: "2024",
    year: "2024",
    position: "below",
    category: "PRODUCT EXPERIMENT",
    title: "E-commerce experiment",
    description:
      "Explored sourcing reliable OTG adapters for wired gaming earphones in Delhi.",
    detail: "Product & Market Study",
  },
  {
    id: "2025",
    year: "2025",
    position: "above",
    category: "FINANCE · AI · RESEARCH",
    title: "Finance and research",
    description:
      "Interned at Marquee Equity & Savvy Merit; built Gemini equity research & NiO synthesis.",
    detail: "IB · SMEs · AI · Nanoparticles",
  },
  {
    id: "present",
    year: "Present",
    position: "below",
    category: "POSTGRADUATE & MARKETS",
    title: "Current exploration",
    description:
      "Pursuing M.Sc. Physics & M.A. Economics while trading personal and prop accounts.",
    detail: "Physics · Economics · Trading",
  },
];

// Smooth continuous C1 sine-like Bezier wave: Troughs at y=340 (Below), Crests at y=260 (Above)
const DESKTOP_PATH =
  "M 120 340 C 240 340, 240 260, 360 260 C 480 260, 480 340, 600 340 C 720 340, 720 260, 840 260 C 960 260, 960 340, 1080 340";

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
      const isDesktop = window.matchMedia("(min-width: 961px)").matches;

      if (motion.matches) {
        if (desktopPath) {
          desktopPath.style.strokeDasharray = "none";
          desktopPath.style.strokeDashoffset = "0";
        }
        if (mobilePath) {
          mobilePath.style.strokeDasharray = "none";
          mobilePath.style.strokeDashoffset = "0";
        }
        return;
      }

      ctx = gsap.context(() => {
        if (isDesktop && desktopPath) {
          const len = desktopPath.getTotalLength();
          gsap.set(desktopPath, { strokeDasharray: len, strokeDashoffset: len });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: ".tl-desktop-canvas",
              start: "top 78%",
              end: "bottom 55%",
              scrub: 0.55,
            },
          });

          tl.to(desktopPath, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);

          const items = gsap.utils.toArray<HTMLElement>(".tl-desktop-item");
          items.forEach((item, idx) => {
            const at = 0.04 + idx * 0.2;
            const node = item.querySelector(".tl-node");
            const stem = item.querySelector(".tl-stem");
            const content = item.querySelector(".tl-content");

            if (node) {
              tl.fromTo(
                node,
                { scale: 0.5, opacity: 0.25 },
                { scale: 1, opacity: 1, duration: 0.1, ease: "power2.out" },
                at
              );
            }
            if (stem) {
              tl.fromTo(
                stem,
                { scaleY: 0, opacity: 0 },
                { scaleY: 1, opacity: 1, duration: 0.1, ease: "power2.out" },
                at + 0.02
              );
            }
            if (content) {
              tl.fromTo(
                content,
                { y: 10, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.16, ease: "power2.out" },
                at + 0.04
              );
            }

            ScrollTrigger.create({
              trigger: ".tl-desktop-canvas",
              start: `top+=${idx * 55} 65%`,
              end: "bottom 20%",
              toggleClass: { targets: item, className: "is-active" },
            });
          });
        }

        if (!isDesktop) {
          if (mobilePath) {
            const mLen = mobilePath.getTotalLength();
            gsap.set(mobilePath, { strokeDasharray: mLen, strokeDashoffset: mLen });
            gsap.to(mobilePath, {
              strokeDashoffset: 0,
              ease: "none",
              scrollTrigger: {
                trigger: ".tl-mobile-list",
                start: "top 75%",
                end: "bottom 72%",
                scrub: 0.55,
              },
            });
          }

          gsap.utils.toArray<HTMLElement>(".tl-mobile-item").forEach((item) => {
            gsap.from(item, {
              y: 18,
              opacity: 0,
              duration: 0.55,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: item,
                start: "top 82%",
                once: true,
              },
            });
            ScrollTrigger.create({
              trigger: item,
              start: "top 68%",
              end: "bottom 35%",
              toggleClass: { targets: item, className: "is-active" },
            });
          });
        }
      }, section);

      ScrollTrigger.refresh();
    };

    setup();
    window.addEventListener("resize", setup);
    motion.addEventListener("change", setup);

    return () => {
      window.removeEventListener("resize", setup);
      motion.removeEventListener("change", setup);
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="journey-section section-pad"
      id="journey"
      data-surface="light"
    >
      <div className="editorial-container">
        <div className="journey-header">
          <p className="eyebrow">CHRONOLOGY</p>
          <h2 className="section-heading">A few milestones that shaped my interests.</h2>
          <p className="journey-lead">
            Selected experiences across education, research, financial markets and independent
            projects.
          </p>
        </div>

        {/* Desktop: Smooth continuous curvy wave between alternating Above/Below milestones */}
        <div className="tl-desktop-canvas">
          <svg
            className="tl-desktop-svg"
            viewBox="0 0 1200 580"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d={DESKTOP_PATH} stroke="rgba(23, 19, 31, 0.16)" strokeWidth="1.5" />
            <path
              className="tl-desktop-progress"
              d={DESKTOP_PATH}
              stroke="#8B624A"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>

          <ol className="tl-desktop-grid">
            {milestones.map((m) => (
              <li
                key={m.id}
                className={`tl-desktop-item tl-desktop-item--${m.position}`}
              >
                <div className="tl-node" aria-hidden="true" />
                <div className="tl-stem" aria-hidden="true" />
                <div className="tl-content">
                  <span className="tl-year">{m.year}</span>
                  <div className="tl-copy">
                    <span className="mono-label">{m.category}</span>
                    <h3>{m.title}</h3>
                    <p>{m.description}</p>
                    <span className="tl-detail">{m.detail}</span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile / Tablet: Straight vertical line timeline */}
        <div className="tl-mobile-wrap">
          <svg
            className="tl-mobile-svg"
            viewBox="0 0 28 800"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M 14 10 L 14 790" stroke="rgba(23, 19, 31, 0.18)" strokeWidth="1.5" />
            <path
              className="tl-mobile-progress"
              d="M 14 10 L 14 790"
              stroke="#8B624A"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          <ol className="tl-mobile-list">
            {milestones.map((m) => (
              <li key={m.id} className="tl-mobile-item">
                <div className="tl-mobile-node" aria-hidden="true" />
                <span className="tl-year">{m.year}</span>
                <span className="mono-label">{m.category}</span>
                <h3>{m.title}</h3>
                <p>{m.description}</p>
                <span className="tl-detail">{m.detail}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
