"use client";

import { FileText, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { RESUME_URL } from "@/lib/site";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Research", href: "#research" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

const SECTION_TO_NAV: Record<string, string> = {
  work: "#work",
  finance: "#work",
  technology: "#work",
  research: "#research",
  initiatives: "#research",
  about: "#about",
  skills: "#skills",
  contact: "#contact",
};

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#work");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const headerRef = useRef<HTMLElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("portfolio-theme", next);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    const sections = Object.keys(SECTION_TO_NAV)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));

        if (visible[0]) {
          const mapped = SECTION_TO_NAV[visible[0].target.id];
          if (mapped) setActiveHref(mapped);
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    firstMobileLinkRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="container header-inner">
        <a href="#top" className="brand-mark" onClick={() => setMenuOpen(false)}>
          <span className="brand-square" aria-hidden="true" />
          <span>ARYAN ARUN TUMSARE</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${activeHref === item.href ? "is-active" : ""}`.trim()}
              aria-current={activeHref === item.href ? "true" : undefined}
              onClick={() => setActiveHref(item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume-btn"
          >
            <FileText size={14} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav-drawer" className="mobile-nav-drawer">
          <nav aria-label="Mobile navigation" className="mobile-nav-links">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                ref={idx === 0 ? firstMobileLinkRef : undefined}
                href={item.href}
                className={`mobile-nav-link ${activeHref === item.href ? "is-active" : ""}`.trim()}
                onClick={() => {
                  setActiveHref(item.href);
                  setMenuOpen(false);
                }}
              >
                {item.label}
              </a>
            ))}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-resume-link"
              onClick={() => setMenuOpen(false)}
            >
              Resume (PDF)
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
