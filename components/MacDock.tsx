"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export type PageId =
  | "home"
  | "journey"
  | "finance"
  | "technology"
  | "research"
  | "startup"
  | "skills"
  | "about"
  | "contact";

export const PAGE_ORDER: PageId[] = [
  "home",
  "journey",
  "finance",
  "technology",
  "research",
  "startup",
  "skills",
  "about",
  "contact",
];

interface DockItem {
  id: PageId | "cv";
  label: string;
  href: string;
  external?: boolean;
}

const dockItems: DockItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "journey", label: "Journey", href: "#journey" },
  { id: "finance", label: "Finance", href: "#finance" },
  { id: "technology", label: "Tech & AI", href: "#technology" },
  { id: "research", label: "Research", href: "#research" },
  { id: "startup", label: "Startup", href: "#startup" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "about", label: "About", href: "#about" },
  { id: "cv", label: "CV", href: "/resume.pdf", external: true },
  { id: "contact", label: "Contact", href: "#contact" },
];

function AnimatedDockIcon({ id, isActive }: { id: DockItem["id"]; isActive: boolean }) {
  switch (id) {
    case "home":
      return (
        <svg viewBox="0 0 44 36" fill="none" className="dock-svg" aria-hidden="true">
          <motion.path
            d="M7 17L22 5L37 17V30C37 31.66 35.66 33 34 33H10C8.34 33 7 31.66 7 30V17Z"
            fill="url(#cyanHome)"
            stroke="#00C4DC"
            strokeWidth="1.35"
            animate={isActive ? { y: [0, -1.2, 0] } : { y: 0 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.rect
            x="18"
            y="20"
            width="8"
            height="13"
            rx="2"
            fill="#FFFFFF"
            fillOpacity="0.95"
            animate={isActive ? { fillOpacity: [0.8, 1, 0.8] } : { fillOpacity: 0.92 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="cyanHome" x1="7" y1="5" x2="37" y2="33" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D6FCFF" />
              <stop offset="1" stopColor="#4CE4F7" stopOpacity="0.82" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "journey":
      return (
        <svg viewBox="0 0 44 36" fill="none" className="dock-svg" aria-hidden="true">
          <rect x="5" y="4" width="34" height="28" rx="7" fill="url(#cyanJourney)" stroke="#00C4DC" strokeWidth="1.25" />
          <motion.path
            d="M11 24C16 24 16 12 22 12C28 12 28 24 33 14"
            stroke="#081C21"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0.85 }}
            animate={{ pathLength: [0.4, 1, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            cx="33"
            cy="14"
            r="2.6"
            fill="#D1FA17"
            stroke="#081C21"
            strokeWidth="1.1"
            animate={{ scale: [1, 1.32, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="cyanJourney" x1="5" y1="4" x2="39" y2="32" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E2FEFF" />
              <stop offset="1" stopColor="#63E9F8" stopOpacity="0.84" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "finance":
      return (
        <svg viewBox="0 0 44 36" fill="none" className="dock-svg" aria-hidden="true">
          <rect x="5" y="4" width="34" height="28" rx="7" fill="url(#cyanFin)" stroke="#00C4DC" strokeWidth="1.25" />
          <motion.rect
            x="11"
            y="20"
            width="4"
            height="7"
            rx="1.2"
            fill="#081C21"
            fillOpacity="0.65"
            animate={{ scaleY: [0.75, 1, 0.75] }}
            style={{ originY: "27px" }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.rect
            x="18"
            y="15"
            width="4"
            height="12"
            rx="1.2"
            fill="#081C21"
            fillOpacity="0.84"
            animate={{ scaleY: [0.8, 1.08, 0.8] }}
            style={{ originY: "27px" }}
            transition={{ duration: 1.8, delay: 0.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.rect
            x="25"
            y="10"
            width="4"
            height="17"
            rx="1.2"
            fill="#081C21"
            animate={{ scaleY: [0.85, 1.06, 0.85] }}
            style={{ originY: "27px" }}
            transition={{ duration: 1.8, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M11 16L19 11L25 13L33 8"
            stroke="#D1FA17"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ pathLength: [0.5, 1, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="cyanFin" x1="5" y1="4" x2="39" y2="32" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E4FEFF" />
              <stop offset="1" stopColor="#5BE6F7" stopOpacity="0.82" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "technology":
      return (
        <svg viewBox="0 0 44 36" fill="none" className="dock-svg" aria-hidden="true">
          <rect x="5" y="4" width="34" height="28" rx="7" fill="url(#cyanTech)" stroke="#00C4DC" strokeWidth="1.25" />
          <motion.path
            d="M16 14L11.5 18L16 22M28 14L32.5 18L28 22"
            stroke="#081C21"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ x: [0, 0.8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            cx="22"
            cy="18"
            r="3"
            fill="#D1FA17"
            stroke="#081C21"
            strokeWidth="1.2"
            animate={{ scale: [0.9, 1.25, 0.9] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="cyanTech" x1="5" y1="4" x2="39" y2="32" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E2FEFF" />
              <stop offset="1" stopColor="#5BE6F7" stopOpacity="0.84" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "research":
      return (
        <svg viewBox="0 0 44 36" fill="none" className="dock-svg" aria-hidden="true">
          <rect x="5" y="4" width="34" height="28" rx="7" fill="url(#cyanRes)" stroke="#00C4DC" strokeWidth="1.25" />
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
            style={{ originX: "22px", originY: "18px" }}
          >
            <ellipse cx="22" cy="18" rx="10" ry="4.4" stroke="#081C21" strokeWidth="1.4" />
            <ellipse
              cx="22"
              cy="18"
              rx="10"
              ry="4.4"
              transform="rotate(60 22 18)"
              stroke="#081C21"
              strokeWidth="1.4"
            />
          </motion.g>
          <circle cx="22" cy="18" r="2.5" fill="#D1FA17" stroke="#081C21" strokeWidth="1.1" />
          <defs>
            <linearGradient id="cyanRes" x1="5" y1="4" x2="39" y2="32" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E4FEFF" />
              <stop offset="1" stopColor="#5CE7F8" stopOpacity="0.82" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "startup":
      return (
        <svg viewBox="0 0 44 36" fill="none" className="dock-svg" aria-hidden="true">
          <rect x="5" y="4" width="34" height="28" rx="7" fill="url(#cyanStartup)" stroke="#00C4DC" strokeWidth="1.25" />
          <motion.g
            animate={{ y: [0.8, -1.6, 0.8] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M22 8C25.5 11.5 26.5 16.5 25 22H19C17.5 16.5 18.5 11.5 22 8Z"
              fill="#FFFFFF"
              stroke="#081C21"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M19 19L15 22L18 24M25 19L29 22L26 24" stroke="#081C21" strokeWidth="1.3" strokeLinecap="round" />
            <circle cx="22" cy="15" r="1.8" fill="#D1FA17" stroke="#081C21" strokeWidth="1" />
          </motion.g>
          <motion.path
            d="M20.5 24L22 28L23.5 24"
            fill="#D1FA17"
            animate={{ scaleY: [0.8, 1.35, 0.8], opacity: [0.7, 1, 0.7] }}
            style={{ originY: "24px" }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="cyanStartup" x1="5" y1="4" x2="39" y2="32" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E6FDFF" />
              <stop offset="1" stopColor="#5BE6F7" stopOpacity="0.82" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "skills":
      return (
        <svg viewBox="0 0 44 36" fill="none" className="dock-svg" aria-hidden="true">
          <rect x="5" y="4" width="34" height="28" rx="7" fill="url(#cyanSkills)" stroke="#00C4DC" strokeWidth="1.25" />
          <line x1="12" y1="13" x2="32" y2="13" stroke="#081C21" strokeWidth="1.6" strokeLinecap="round" />
          <motion.circle
            cx="18"
            cy="13"
            r="2.4"
            fill="#D1FA17"
            stroke="#081C21"
            strokeWidth="1.1"
            animate={{ cx: [16, 26, 16] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <line x1="12" y1="22" x2="32" y2="22" stroke="#081C21" strokeWidth="1.6" strokeLinecap="round" />
          <motion.circle
            cx="26"
            cy="22"
            r="2.4"
            fill="#FFFFFF"
            stroke="#081C21"
            strokeWidth="1.1"
            animate={{ cx: [27, 17, 27] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="cyanSkills" x1="5" y1="4" x2="39" y2="32" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E4FEFF" />
              <stop offset="1" stopColor="#5BE6F7" stopOpacity="0.82" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "about":
      return (
        <svg viewBox="0 0 44 36" fill="none" className="dock-svg" aria-hidden="true">
          <motion.circle
            cx="22"
            cy="18"
            r="13.5"
            fill="url(#cyanSmile)"
            stroke="#00C4DC"
            strokeWidth="1.35"
            animate={isActive ? { scale: [1, 1.05, 1] } : { scale: 1 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            cx="17.5"
            cy="15.5"
            r="1.4"
            fill="#081C21"
            animate={{ scaleY: [1, 1, 0.15, 1, 1] }}
            transition={{ duration: 3.4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
          />
          <motion.circle
            cx="26.5"
            cy="15.5"
            r="1.4"
            fill="#081C21"
            animate={{ scaleY: [1, 1, 0.15, 1, 1] }}
            transition={{ duration: 3.4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
          />
          <motion.path
            d="M16.5 21C18 23.6 26 23.6 27.5 21"
            stroke="#081C21"
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={{
              d: [
                "M16.5 21C18 23.6 26 23.6 27.5 21",
                "M16 20.6C18 24.4 26 24.4 28 20.6",
                "M16.5 21C18 23.6 26 23.6 27.5 21",
              ],
            }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="cyanSmile" x1="10" y1="5" x2="34" y2="31" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E6FDFF" />
              <stop offset="1" stopColor="#5CE7F8" stopOpacity="0.84" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "cv":
      return (
        <svg viewBox="0 0 44 36" fill="none" className="dock-svg" aria-hidden="true">
          <rect x="9" y="3" width="26" height="30" rx="5" fill="url(#cvGlass)" stroke="#00C4DC" strokeWidth="1.25" />
          <motion.line
            x1="15"
            y1="12"
            x2="29"
            y2="12"
            stroke="#081C21"
            strokeWidth="1.7"
            strokeLinecap="round"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.line
            x1="15"
            y1="18"
            x2="29"
            y2="18"
            stroke="#081C21"
            strokeWidth="1.7"
            strokeLinecap="round"
            animate={{ opacity: [0.45, 0.9, 0.45] }}
            transition={{ duration: 2, delay: 0.3, repeat: Infinity }}
          />
          <line x1="15" y1="24" x2="24" y2="24" stroke="#081C21" strokeWidth="1.7" strokeLinecap="round" strokeOpacity="0.55" />
          <defs>
            <linearGradient id="cvGlass" x1="9" y1="3" x2="35" y2="33" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E6FDFF" stopOpacity="0.95" />
              <stop offset="1" stopColor="#6CEBF9" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "contact":
      return (
        <svg viewBox="0 0 44 36" fill="none" className="dock-svg" aria-hidden="true">
          <path
            d="M11 10C11 5.58 14.58 2 19 2H31C35.42 2 39 5.58 39 10V27C39 29.21 37.21 31 35 31H11V10Z"
            fill="url(#cyanMail)"
            stroke="#00C4DC"
            strokeWidth="1.25"
          />
          <motion.g
            animate={{ y: [0, -1.2, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="4" y="13" width="20" height="14" rx="2.5" fill="#FFFFFF" fillOpacity="0.95" />
            <path d="M5 14L14 21L23 14" stroke="#00A8BD" strokeWidth="1.5" strokeLinecap="round" />
          </motion.g>
          <motion.path
            d="M31 2V0.5M31 2L37 4L31 6V2Z"
            stroke="#081C21"
            strokeWidth="1.1"
            fill="#D1FA17"
            animate={{ rotate: [0, -8, 0] }}
            style={{ originX: "31px", originY: "6px" }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="cyanMail" x1="11" y1="2" x2="39" y2="31" gradientUnits="userSpaceOnUse">
              <stop stopColor="#BDF9FF" stopOpacity="0.95" />
              <stop offset="1" stopColor="#4CE4F7" stopOpacity="0.76" />
            </linearGradient>
          </defs>
        </svg>
      );
  }
}

export default function MacDock({
  activePage,
  onNavigate,
  theme,
  onToggleTheme,
}: {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);

  const dockWrapRef = useRef<HTMLElement>(null);
  const menuWrapRef = useRef<HTMLDivElement>(null);
  const collapseTimerRef = useRef<number | null>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const lastScrollYRef = useRef(0);

  // Close menu/dock on Escape or outside pointer down
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExpanded(false);
        setPinnedOpen(false);
        setMenuOpen(false);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (dockWrapRef.current && !dockWrapRef.current.contains(target)) {
        setPinnedOpen(false);
        setExpanded(false);
      }
      if (menuWrapRef.current && !menuWrapRef.current.contains(target)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  // Scroll-up slow buttery dock popup when scrolling back up on long pages
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;

      if (delta < -22 && currentY > 20) {
        setExpanded(true);
        if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = window.setTimeout(() => {
          if (!pinnedOpen) setExpanded(false);
        }, 2800);
      } else if (delta > 36 && !pinnedOpen) {
        setExpanded(false);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    };
  }, [pinnedOpen]);

  const handleMouseEnter = () => {
    if (collapseTimerRef.current) {
      window.clearTimeout(collapseTimerRef.current);
      collapseTimerRef.current = null;
    }
    setExpanded(true);
  };

  const handleMouseLeave = () => {
    if (pinnedOpen) return;
    if (collapseTimerRef.current) window.clearTimeout(collapseTimerRef.current);
    collapseTimerRef.current = window.setTimeout(() => {
      setExpanded(false);
    }, 280);
  };

  const handleCollapsedClick = () => {
    if (collapseTimerRef.current) {
      window.clearTimeout(collapseTimerRef.current);
      collapseTimerRef.current = null;
    }
    setPinnedOpen(true);
    setExpanded(true);
  };

  const currentIdx = PAGE_ORDER.indexOf(activePage);
  const prevPage = PAGE_ORDER[(currentIdx - 1 + PAGE_ORDER.length) % PAGE_ORDER.length];
  const nextPage = PAGE_ORDER[(currentIdx + 1) % PAGE_ORDER.length];
  const activeLabel = dockItems.find((i) => i.id === activePage)?.label ?? "Home";

  return (
    <>
      <div className="nav-progress" aria-hidden="true" />

      {/* SVG Liquid Glass displacement filter */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <filter id="dock-liquid-glass" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* Top Crisp Black-Bordered Header: Brand | Theme Toggle | Resume | Contact | 3-Line Menu */}
      <header className="top-minimal-bar">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>

        <button
          type="button"
          className="brand-pill"
          onClick={() => onNavigate("home")}
          aria-label="Aryan Arun Tumsare home"
        >
          <span className="brand-pixel-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>ARYAN ARUN TUMSARE</span>
        </button>

        <div className="top-minimal-actions" ref={menuWrapRef}>
          <button
            type="button"
            className="top-theme-pill"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun size={13} strokeWidth={1.9} aria-hidden="true" />
            ) : (
              <Moon size={13} strokeWidth={1.9} aria-hidden="true" />
            )}
            <span className="top-theme-label">{theme === "dark" ? "LIGHT" : "DARK"}</span>
          </button>

          <a
            className="top-action-pill"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileText size={13} strokeWidth={1.8} aria-hidden="true" />
            <span>RESUME</span>
          </a>

          <button
            type="button"
            className="top-contact-pill"
            onClick={() => {
              setMenuOpen(false);
              onNavigate("contact");
            }}
          >
            <span>CONTACT</span>
            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="top-menu-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="header-menu-dropdown"
          >
            {menuOpen ? <X size={16} strokeWidth={2} /> : <Menu size={16} strokeWidth={2} />}
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                id="header-menu-dropdown"
                className="header-menu-dropdown"
                aria-label="Full site menu"
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.97 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {dockItems.map((item, idx) => {
                  const isActive = !item.external && activePage === item.id;
                  if (item.external) {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="header-menu-item"
                        onClick={() => setMenuOpen(false)}
                      >
                        <span className="header-menu-idx">[0{idx + 1}]</span>
                        <span>{item.label}</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    );
                  }
                  return (
                    <button
                      key={item.label}
                      type="button"
                      className={isActive ? "header-menu-item is-active" : "header-menu-item"}
                      onClick={() => {
                        setMenuOpen(false);
                        onNavigate(item.id as PageId);
                      }}
                    >
                      <span className="header-menu-idx">[{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}]</span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Subtle Bottom Navigation Strip: Prev Arrow | Collapsible Liquid Glass Dock | Next Arrow */}
      <nav
        ref={dockWrapRef}
        className="mac-dock-wrap"
        aria-label="Primary portfolio launcher dock"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="dock-stage-row">
          <button
            type="button"
            className="page-arrow-btn liquid-glass-dock"
            onClick={() => onNavigate(prevPage)}
            aria-label={`Previous section (${prevPage})`}
            title={`Previous (${prevPage}) — Left Arrow Key`}
          >
            <ArrowLeft size={14} strokeWidth={2.2} aria-hidden="true" />
          </button>

          {!expanded ? (
            <motion.button
              type="button"
              onClick={handleCollapsedClick}
              className="dock-collapsed-pill liquid-glass-dock"
              aria-label={`Open navigation dock (${activeLabel} active)`}
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="dock-collapsed-grip" aria-hidden="true" />
              <span className="dock-collapsed-meta">
                0{currentIdx + 1}/0{PAGE_ORDER.length} · {activeLabel}
              </span>
              <span className="dock-collapsed-dots" aria-hidden="true">
                <span className="is-lit" />
                <span />
                <span />
              </span>
            </motion.button>
          ) : (
            <motion.div
              className="mac-dock liquid-glass-dock"
              initial={{ opacity: 0, y: 26, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
            >
              {dockItems.map((item) => {
                const isActive = !item.external && activePage === item.id;

                if (item.external) {
                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dock-item"
                      whileHover={{ y: -5, scale: 1.08 }}
                      whileTap={{ scale: 0.94 }}
                      transition={{ type: "spring", stiffness: 420, damping: 24 }}
                    >
                      <span className="dock-icon-wrap">
                        <AnimatedDockIcon id={item.id} isActive={false} />
                      </span>
                      <span className="dock-label">{item.label}</span>
                    </motion.a>
                  );
                }

                return (
                  <motion.button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      onNavigate(item.id as PageId);
                      setPinnedOpen(false);
                      setExpanded(false);
                    }}
                    className={isActive ? "dock-item is-active" : "dock-item"}
                    aria-current={isActive ? "page" : undefined}
                    whileHover={{ y: -5, scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 420, damping: 24 }}
                  >
                    <span className="dock-icon-wrap">
                      <AnimatedDockIcon id={item.id} isActive={isActive} />
                    </span>
                    <span className="dock-label">{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="dock-active-indicator"
                        className="dock-active-dot"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        aria-hidden="true"
                      />
                    )}
                  </motion.button>
                );
              })}
            </motion.div>
          )}

          <button
            type="button"
            className="page-arrow-btn liquid-glass-dock"
            onClick={() => onNavigate(nextPage)}
            aria-label={`Next section (${nextPage})`}
            title={`Next (${nextPage}) — Right Arrow Key`}
          >
            <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>
      </nav>
    </>
  );
}
