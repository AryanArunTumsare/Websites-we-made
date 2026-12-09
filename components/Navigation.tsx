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

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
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
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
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

    return () => context.revert();
  }, []);

  return (
    <header className="nav-wrap" ref={headerRef}>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <a className="wordmark" href="#top" aria-label="Aryan Tumsare home">
        AT<span>.</span>
      </a>
      <nav id="primary-navigation" className={open ? "nav-links nav-open" : "nav-links"} aria-label="Primary">
        {links.map(([label, href], index) => (
          <a
            key={label}
            href={href}
            ref={index === 0 ? firstLinkRef : undefined}
            onClick={() => setOpen(false)}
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
        aria-controls="primary-navigation"
      >
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <div className="nav-progress" aria-hidden="true" />
    </header>
  );
}
