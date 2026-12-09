"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const links = [
  ["ABOUT", "#about"],
  ["WORK", "#projects"],
  ["EXPLORATION", "#capabilities"],
  ["CONTACT", "#contact"],
] as const;

type SurfaceTone = "dark" | "light";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [surface, setSurface] = useState<SurfaceTone>("dark");
  const [activeSection, setActiveSection] = useState<string>("#top");
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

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

  // Adapt navigation polarity and active link to the section beneath the header
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id][data-surface]")
    );
    if (sections.length === 0) return;

    const updateFromScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const probeY = 44;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const nextSurface = section.dataset.surface === "light" ? "light" : "dark";
          setSurface(nextSurface);
          setActiveSection(`#${section.id}`);
          break;
        }
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, []);

  // Scroll progress bar with live reduced-motion support
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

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

  const handlePillPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = pillRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const glassToneClass = surface === "light" ? "liquid-glass--light" : "liquid-glass--dark";

  return (
    <header className="nav-wrap" ref={headerRef} data-surface={surface} data-scrolled={scrolled}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div
        ref={pillRef}
        className={`nav-pill liquid-glass ${glassToneClass} liquid-glass-pill liquid-glass-interactive`}
        onPointerMove={handlePillPointerMove}
      >
        <a className="wordmark" href="#top" aria-label="Aryan Tumsare home" onClick={() => setOpen(false)}>
          AT<span>.</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className={activeSection === href ? "is-active" : undefined}
              aria-current={activeSection === href ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <a className="nav-availability" href="#contact">
          <span aria-hidden="true" />
          <span className="nav-availability-label">OPEN TO OPPORTUNITIES</span>
        </a>

        <button
          ref={buttonRef}
          className="mobile-menu"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          className={`nav-mobile-drawer liquid-glass ${glassToneClass}`}
          aria-label="Mobile navigation"
        >
          {links.map(([label, href], index) => (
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
          <a className="nav-mobile-status" href="#contact" onClick={() => setOpen(false)}>
            <span aria-hidden="true" />
            OPEN TO OPPORTUNITIES
          </a>
        </nav>
      )}

      <div className="nav-progress" aria-hidden="true" />
    </header>
  );
}
