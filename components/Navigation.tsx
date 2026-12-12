"use client";

import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  ["Journey", "#journey"],
  ["Finance", "#finance"],
  ["Technology", "#technology"],
  ["Research", "#research"],
  ["Initiatives", "#initiatives"],
  ["Beyond", "#beyond"],
  ["Skills", "#skills"],
] as const;

const navHrefs = new Set<string>(navLinks.map(([, href]) => href));

type SurfaceTone = "dark" | "light";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [surface, setSurface] = useState<SurfaceTone>("dark");
  const [activeSection, setActiveSection] = useState<string>("#top");
  const [scrolled, setScrolled] = useState(false);
  const [slider, setSlider] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  // Adapt Liquid Glass header polarity to the section beneath it
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id][data-surface]")
    );
    if (sections.length === 0) return;

    const updateFromScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const surfaceProbeY = 56;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= surfaceProbeY && rect.bottom > surfaceProbeY) {
          setSurface(section.dataset.surface === "dark" ? "dark" : "light");
          break;
        }
      }

      if (y < 100) {
        setActiveSection("#top");
        return;
      }

      const activeProbeY = Math.min(window.innerHeight * 0.34, 240);
      let nextActive = "#top";
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= activeProbeY && rect.bottom > activeProbeY) {
          const id = `#${section.id}`;
          nextActive = navHrefs.has(id) ? id : "#top";
          break;
        }
      }
      setActiveSection(nextActive);
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, []);

  // Position sliding underline indicator under the active nav link
  useEffect(() => {
    const syncSlider = () => {
      const activeEl = linkRefs.current[activeSection];
      if (!activeEl) {
        setSlider((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
        return;
      }
      setSlider({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        opacity: 1,
      });
    };

    syncSlider();
    window.addEventListener("resize", syncSlider, { passive: true });
    return () => window.removeEventListener("resize", syncSlider);
  }, [activeSection]);

  // Subtle scroll progress hairline (fallback when CSS animation-timeline: scroll() is unsupported)
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    if (CSS.supports("animation-timeline: scroll()")) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let context: gsap.Context | null = null;

    const sync = () => {
      context?.revert();
      context = null;
      if (motion.matches) return;

      context = gsap.context(() => {
        gsap.set(".nav-progress", { scaleX: 0, transformOrigin: "left center" });
        gsap.to(".nav-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.35,
          },
        });
      }, header);
    };

    sync();
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      context?.revert();
    };
  }, []);

  return (
    <header className="nav-wrap" ref={headerRef} data-surface={surface} data-scrolled={scrolled}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="nav-zones">
        <a
          className="nav-monogram liquid-glass-nav"
          href="#top"
          aria-label="Aryan Arun Tumsare home"
          onClick={() => setOpen(false)}
        >
          <span className="nav-monogram-dot" aria-hidden="true" />
          <span className="nav-monogram-text">ARYAN ARUN TUMSARE</span>
          <span className="nav-monogram-short" data-short="AT" aria-hidden="true" />
        </a>

        <nav className="nav-center-pill liquid-glass-nav" aria-label="Primary">
          {navLinks.map(([label, href]) => (
            <a
              key={label}
              ref={(el) => {
                linkRefs.current[href] = el;
              }}
              href={href}
              onClick={() => setActiveSection(href)}
              className={activeSection === href ? "is-active" : undefined}
              aria-current={activeSection === href ? "location" : undefined}
            >
              {label}
            </a>
          ))}
          <span
            className="nav-pill-slider"
            aria-hidden="true"
            style={{
              width: `${slider.width}px`,
              transform: `translate3d(${slider.left}px, 0, 0)`,
              opacity: slider.opacity,
            }}
          />
        </nav>

        <div className="nav-right-actions">
          <a
            className="nav-resume-cta liquid-glass-nav"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileText size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <a className="nav-connect-cta" href="#contact">
            Contact <ArrowUpRight size={14} strokeWidth={1.85} />
          </a>

          <button
            ref={buttonRef}
            className="mobile-menu liquid-glass-nav"
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            <span>Menu</span>
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          className="nav-mobile-drawer liquid-glass-nav"
          aria-label="Mobile navigation"
        >
          {navLinks.map(([label, href], index) => (
            <a
              key={label}
              href={href}
              ref={index === 0 ? firstLinkRef : undefined}
              className={activeSection === href ? "is-active" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Resume (PDF)
          </a>
          <a className="nav-mobile-status" href="#contact" onClick={() => setOpen(false)}>
            <span aria-hidden="true" />
            Contact — Open to collaborations
          </a>
        </nav>
      )}

      <div className="nav-progress" aria-hidden="true" />
    </header>
  );
}
