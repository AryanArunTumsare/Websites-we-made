"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Atom,
  BookOpen,
  Code2,
  Compass,
  Facebook,
  FileText,
  Gamepad2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  TrendingUp,
  Trophy,
  Youtube,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import CursorFollower from "./CursorFollower";
import HalftoneCanvas from "./HalftoneCanvas";
import Hero from "./Hero";
import JourneyTimeline from "./JourneyTimeline";
import MacDock, { PAGE_ORDER, PageId } from "./MacDock";

const skillGroups = [
  {
    title: "Programming & Software Engineering",
    items: [
      { name: "Python", level: "Built with" },
      { name: "TypeScript / JavaScript", level: "Working knowledge" },
      { name: "Next.js & React", level: "Working knowledge" },
      { name: "Git & GitHub", level: "Built with" },
      { name: "C++ / Java / SQL", level: "Exploring" },
    ],
  },
  {
    title: "AI & Generative AI",
    items: [
      { name: "Gemini API & Prompt Workflows", level: "Built with" },
      { name: "Document Analysis Pipelines", level: "Built with" },
      { name: "LLMs & Agentic Patterns", level: "Exploring" },
      { name: "RAG & Embeddings", level: "Exploring" },
      { name: "PyTorch / Scikit-learn", level: "Exploring" },
    ],
  },
  {
    title: "Finance & Financial Modelling",
    items: [
      { name: "Startup & SME Evaluation", level: "Applied" },
      { name: "Valuation & Benchmarking", level: "Applied" },
      { name: "Equity & Market Research", level: "Applied" },
      { name: "Multi-Horizon Trading", level: "Working knowledge" },
      { name: "Financial Modelling (Excel)", level: "Working knowledge" },
    ],
  },
  {
    title: "Data & Analytics",
    items: [
      { name: "Annual Report Parsing", level: "Built with" },
      { name: "Pandas & NumPy", level: "Working knowledge" },
      { name: "Quantitative Reasoning", level: "Working knowledge" },
      { name: "Data Pipelines", level: "Exploring" },
    ],
  },
  {
    title: "Scientific Research",
    items: [
      { name: "Wet-Chemical / Sol-Gel Synthesis", level: "Applied" },
      { name: "Ag-Doped NiO Nanomaterials", level: "Applied" },
      { name: "Biosensing Literature Review", level: "Working knowledge" },
      { name: "XRD & FESEM Interpretation", level: "Exploring" },
    ],
  },
  {
    title: "Creative & Content Skills",
    items: [
      { name: "Video & YouTube Publishing", level: "Applied" },
      { name: "Long-Form Blogging", level: "Applied" },
      { name: "Community Coordination", level: "Applied" },
      { name: "Product Gap Observation", level: "Working knowledge" },
    ],
  },
] as const;

const validPages = new Set<PageId>(PAGE_ORDER);

function hashToPage(hash: string): PageId {
  const clean = hash.replace(/^#/, "").toLowerCase();
  if (clean === "top" || clean === "" || clean === "home") return "home";
  if (clean === "initiatives") return "startup";
  if (clean === "beyond") return "about";
  if (validPages.has(clean as PageId)) return clean as PageId;
  return "home";
}

const CHAPTER_META: Record<
  PageId,
  {
    index: string;
    label: string;
    nextId: PageId;
    nextLabel: string;
    nextBlurb: string;
  }
> = {
  home: {
    index: "01",
    label: "Home",
    nextId: "journey",
    nextLabel: "Journey",
    nextBlurb: "Chronological path from early experiments to physics, economics and markets.",
  },
  journey: {
    index: "02",
    label: "Journey",
    nextId: "finance",
    nextLabel: "Finance & Markets",
    nextBlurb:
      "Startup evaluation at Marquee Equity, SME research at Savvy Merit and live market practice.",
  },
  finance: {
    index: "03",
    label: "Finance & Markets",
    nextId: "technology",
    nextLabel: "Technology & AI",
    nextBlurb:
      "Four-module Python and Gemini AI workflow built to speed up 200+ page annual-report review.",
  },
  technology: {
    index: "04",
    label: "Technology & AI",
    nextId: "research",
    nextLabel: "Physics & Research",
    nextBlurb: "Sol-gel synthesis and characterisation of Ag-doped NiO nanoparticles for biosensing.",
  },
  research: {
    index: "05",
    label: "Physics & Research",
    nextId: "startup",
    nextLabel: "Startup & Initiatives",
    nextBlurb: "Delhi OTG adapter case study, Kings Legion team coordination and independent media.",
  },
  startup: {
    index: "06",
    label: "Startup & Initiatives",
    nextId: "skills",
    nextLabel: "Skills & Capabilities",
    nextBlurb:
      "Full capability index across Python, AI workflows, financial research, lab work and media.",
  },
  skills: {
    index: "07",
    label: "Skills & Capabilities",
    nextId: "about",
    nextLabel: "About & Beyond",
    nextBlurb: "Hindu College physical science foundation, economic reading, football and cricket.",
  },
  about: {
    index: "08",
    label: "About & Beyond",
    nextId: "contact",
    nextLabel: "Contact & Links",
    nextBlurb: "Open a direct conversation or explore verified social and research profiles.",
  },
  contact: {
    index: "09",
    label: "Contact & Links",
    nextId: "home",
    nextLabel: "Return to Home",
    nextBlurb: "Revisit the overview and interactive discipline switcher.",
  },
};

function ChapterBridge({
  page,
  onNavigate,
}: {
  page: PageId;
  onNavigate: (page: PageId) => void;
}) {
  const idx = PAGE_ORDER.indexOf(page);
  const prevPage = PAGE_ORDER[(idx - 1 + PAGE_ORDER.length) % PAGE_ORDER.length];
  const meta = CHAPTER_META[page];
  const prevMeta = CHAPTER_META[prevPage];

  return (
    <aside className="chapter-bridge-bar" aria-label="Chapter navigation">
      <div className="chapter-bridge-meta">
        <span className="chapter-bridge-step">
          CHAPTER {meta.index} / 0{PAGE_ORDER.length} · {meta.label.toUpperCase()}
        </span>
        <strong className="chapter-bridge-next-title">Next: {meta.nextLabel}</strong>
        <p className="chapter-bridge-blurb">{meta.nextBlurb}</p>
      </div>
      <div className="chapter-bridge-actions">
        <button
          type="button"
          className="chapter-bridge-btn chapter-bridge-btn--ghost"
          onClick={() => onNavigate(prevPage)}
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>{prevMeta.label}</span>
        </button>
        <button
          type="button"
          className="chapter-bridge-btn chapter-bridge-btn--primary"
          onClick={() => onNavigate(meta.nextId)}
        >
          <span>Continue to {meta.nextLabel}</span>
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}

export default function PortfolioShell() {
  const [activePage, setActivePage] = useState<PageId>("home");
  const [transitionKey, setTransitionKey] = useState(0);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Restore saved or system colour theme
  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial: "light" | "dark" =
      saved === "dark" || saved === "light" ? saved : prefersDark ? "dark" : "light";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      window.localStorage.setItem("portfolio-theme", next);
      return next;
    });
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      setActivePage(hashToPage(window.location.hash));
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage((prev) => {
      if (page !== prev) setTransitionKey((k) => k + 1);
      return page;
    });
    const nextHash = page === "home" ? "#home" : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, "", nextHash);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  // Keyboard ArrowLeft / ArrowRight navigation across portfolio pages
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        const idx = PAGE_ORDER.indexOf(activePage);
        handleNavigate(PAGE_ORDER[(idx + 1) % PAGE_ORDER.length]);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        const idx = PAGE_ORDER.indexOf(activePage);
        handleNavigate(PAGE_ORDER[(idx - 1 + PAGE_ORDER.length) % PAGE_ORDER.length]);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePage, handleNavigate]);

  return (
    <MotionConfig reducedMotion="user">
      <main id="main-content" tabIndex={-1} className="portfolio-stage">
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          Viewing {CHAPTER_META[activePage].label}, chapter {CHAPTER_META[activePage].index} of 0
          {PAGE_ORDER.length}
        </div>
        <CursorFollower />
        <MacDock
          activePage={activePage}
          onNavigate={handleNavigate}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        {/* Launcher Sweep Indicator on Page Switch */}
        <AnimatePresence>
          {transitionKey > 0 && (
            <motion.div
              key={transitionKey}
              className="launcher-sweep-bar"
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 1 }}
              animate={{ scaleX: [0, 1, 1], opacity: [1, 1, 0] }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {activePage === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, scale: 0.988, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.992, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <Hero onNavigate={handleNavigate} theme={theme} />
            </motion.div>
          )}

          {activePage === "journey" && (
            <motion.div
              key="journey"
              className="page-view-shell"
              initial={{ opacity: 0, scale: 0.988, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.992, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <JourneyTimeline />
              <div className="editorial-container journey-bridge-container">
                <ChapterBridge page="journey" onNavigate={handleNavigate} />
              </div>
            </motion.div>
          )}

          {activePage === "finance" && (
            <motion.div
              key="finance"
              className="page-view-shell"
              initial={{ opacity: 0, scale: 0.988, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.992, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <section className="finance-section section-pad" id="finance">
                <div className="editorial-container">
                  <div className="section-topline">
                    <p className="eyebrow">[01] FINANCE &amp; MARKETS</p>
                    <span className="mono-tag">VALUATION · RESEARCH · TRADING</span>
                  </div>
                  <h2 className="section-heading">
                    Understanding <mark className="hl hl--lime">value</mark> from two{" "}
                    <mark className="hl hl--cyan">angles.</mark>
                  </h2>

                  <div className="finance-grid">
                    <div className="finance-experience-col">
                      <p className="subsection-kicker">INSTITUTIONAL &amp; RESEARCH EXPOSURE</p>
                      <article className="editorial-entry">
                        <div className="entry-meta">
                          <span className="mono-label">[01] JUL 2025 – JAN 2026</span>
                          <span className="mono-pill">INVESTMENT BANKING</span>
                        </div>
                        <h3>Marquee Equity — Investment Banking Intern</h3>
                        <p>
                          I evaluated 20+ startups on valuation, peer benchmarking and investment
                          research, with a focus on unit economics and market positioning.
                        </p>
                      </article>

                      <article className="editorial-entry">
                        <div className="entry-meta">
                          <span className="mono-label">[02] JUL – AUG 2025</span>
                          <span className="mono-pill">SME RESEARCH</span>
                        </div>
                        <h3>Savvy Merit — Finance Research Analyst</h3>
                        <p>
                          I analysed 25+ SMEs on business performance, financial health and sector
                          dynamics to support investment and commercial research.
                        </p>
                      </article>
                    </div>

                    <div className="finance-trading-col">
                      <div className="trading-panel">
                        <div className="trading-panel-head">
                          <TrendingUp size={17} strokeWidth={1.8} aria-hidden="true" />
                          <span className="mono-label">PERSONAL &amp; PROPRIETARY TRADING</span>
                        </div>
                        <h3>Market mechanics over noise.</h3>
                        <p className="trading-intro">
                          Alongside fundamental research, I trade actively in personal and
                          proprietary accounts, treating markets as a live laboratory for
                          discipline, structure and risk management.
                        </p>

                        <div className="trading-matrix" aria-label="Trading approach summary">
                          <div className="matrix-row">
                            <span className="mono-label">TIMEFRAME</span>
                            <p>I prefer longer-horizon trades and don&apos;t rely only on scalping.</p>
                          </div>
                          <div className="matrix-row">
                            <span className="mono-label">INDICES</span>
                            <p>
                              A mechanics-driven approach that combines broader market information,
                              macro context and investor positioning.
                            </p>
                          </div>
                          <div className="matrix-row">
                            <span className="mono-label">GOLD &amp; CRYPTO</span>
                            <p>
                              I use separate frameworks for gold and cryptocurrency, based on how
                              each behaves, rather than one set of rules for both.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <ChapterBridge page="finance" onNavigate={handleNavigate} />
                </div>
              </section>
            </motion.div>
          )}

          {activePage === "technology" && (
            <motion.div
              key="technology"
              className="page-view-shell"
              initial={{ opacity: 0, scale: 0.988, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.992, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <section className="tech-section section-pad" id="technology">
                <div className="editorial-container">
                  <div className="section-topline">
                    <p className="eyebrow">[02] TECHNOLOGY &amp; AI</p>
                    <a
                      className="mono-link"
                      href="https://github.com/AryanArunTumsare"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      github.com/AryanArunTumsare <ArrowUpRight size={14} />
                    </a>
                  </div>
                  <h2 className="section-heading">
                    Python and Gemini AI <mark className="hl hl--cyan">Equity Research</mark>{" "}
                    Automation
                  </h2>

                  <div className="case-study-grid">
                    <div className="case-study-visual">
                      <p className="mono-label">WORKFLOW ARCHITECTURE</p>
                      <svg
                        className="workflow-svg"
                        viewBox="0 0 640 280"
                        fill="none"
                        role="img"
                        aria-label="Equity research automation workflow: 200+ page annual reports processed through four AI-assisted Python and Gemini modules into structured research output"
                      >
                        <rect
                          x="12"
                          y="72"
                          width="172"
                          height="136"
                          rx="4"
                          fill="#0E1216"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                        <text x="28" y="106" fill="#5ce7f8" fontSize="10" fontFamily="monospace">
                          01 · INPUT
                        </text>
                        <text x="28" y="136" fill="#ffffff" fontSize="15" fontWeight="700">
                          Annual Reports
                        </text>
                        <text x="28" y="160" fill="#cbd5e1" fontSize="11.5">
                          200+ pages per filing
                        </text>
                        <text x="28" y="182" fill="#94a3b8" fontSize="10.5">
                          Financials · MD&amp;A · Notes
                        </text>

                        <path
                          d="M 184 140 L 228 140"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeDasharray="4 4"
                        />
                        <polygon points="228,135 238,140 228,145" fill="currentColor" />

                        <rect
                          x="238"
                          y="40"
                          width="170"
                          height="200"
                          rx="4"
                          fill="#0E1216"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        />
                        <text x="255" y="72" fill="#D1FA17" fontSize="10" fontFamily="monospace">
                          02 · PIPELINE
                        </text>
                        <text x="255" y="100" fill="#ffffff" fontSize="15" fontWeight="700">
                          Python + Gemini
                        </text>
                        <text x="255" y="124" fill="#cbd5e1" fontSize="11.5">
                          4 AI-assisted modules
                        </text>
                        <rect x="255" y="142" width="136" height="20" rx="2" fill="#1E293B" />
                        <text x="265" y="156" fill="#ffffff" fontSize="10" fontFamily="monospace">
                          Extraction &amp; Parsing
                        </text>
                        <rect x="255" y="168" width="136" height="20" rx="2" fill="#1E293B" />
                        <text x="265" y="182" fill="#ffffff" fontSize="10" fontFamily="monospace">
                          Structured Synthesis
                        </text>
                        <rect x="255" y="194" width="136" height="20" rx="2" fill="#1E293B" />
                        <text x="265" y="208" fill="#ffffff" fontSize="10" fontFamily="monospace">
                          Analyst Review Loop
                        </text>

                        <path
                          d="M 408 140 L 444 140"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeDasharray="4 4"
                        />
                        <polygon points="444,135 454,140 444,145" fill="currentColor" />

                        <rect
                          x="454"
                          y="72"
                          width="174"
                          height="136"
                          rx="4"
                          fill="#0E1216"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                        <text x="470" y="106" fill="#D1FA17" fontSize="10" fontFamily="monospace">
                          03 · OUTCOME
                        </text>
                        <text x="470" y="136" fill="#ffffff" fontSize="15" fontWeight="700">
                          Research Brief
                        </text>
                        <text x="470" y="160" fill="#D1FA17" fontSize="11.5" fontWeight="600">
                          80%+ time reduction
                        </text>
                        <text x="470" y="182" fill="#cbd5e1" fontSize="10">
                          Own testing first-pass gain
                        </text>
                      </svg>

                      <div className="case-metrics-strip">
                        <div>
                          <span className="metric-val">200+</span>
                          <span className="metric-lbl">Pages per report</span>
                        </div>
                        <div>
                          <span className="metric-val">4</span>
                          <span className="metric-lbl">AI-assisted modules</span>
                        </div>
                        <div>
                          <span className="metric-val">80%+</span>
                          <span className="metric-lbl">Less research time (own testing)</span>
                        </div>
                      </div>
                    </div>

                    <div className="case-study-details">
                      <div className="cs-block">
                        <span className="mono-label">[01] PROBLEM &amp; OBJECTIVE</span>
                        <p>
                          Reading annual reports of 200+ pages by hand creates a bottleneck before
                          real valuation work begins. My goal was to speed up first-pass extraction
                          with Python and Gemini AI while keeping the final analytical judgement
                          with a person.
                        </p>
                      </div>
                      <div className="cs-block">
                        <span className="mono-label">[02] TOOLS, PROCESS &amp; CONTRIBUTION</span>
                        <p>
                          I designed and built a four-module Python and Gemini AI workflow that
                          ingests long corporate filings, structures key disclosures and surfaces
                          the points that matter for company analysis.
                        </p>
                      </div>
                      <div className="cs-block">
                        <span className="mono-label">[03] RESULTS &amp; LIMITATIONS</span>
                        <p>
                          In my testing, the workflow cut initial research preparation time by more
                          than 80% on reports of 200+ pages. The output still needs manual checking
                          against primary tables and footnotes. I&apos;ll publish the module
                          specifications and code walkthroughs once they&apos;re ready.
                        </p>
                      </div>
                      <div className="cs-block-cta">
                        <button
                          type="button"
                          onClick={() => handleNavigate("skills")}
                          className="btn-primary-dark"
                        >
                          <span>VIEW TECHNICAL SKILLS INDEX</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <ChapterBridge page="technology" onNavigate={handleNavigate} />
                </div>
              </section>
            </motion.div>
          )}

          {activePage === "research" && (
            <motion.div
              key="research"
              className="page-view-shell"
              initial={{ opacity: 0, scale: 0.988, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.992, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <section className="research-section section-pad" id="research">
                <div className="editorial-container">
                  <div className="section-topline">
                    <p className="eyebrow">[03] PHYSICS &amp; SCIENTIFIC RESEARCH</p>
                    <span className="mono-tag">NANOMATERIALS · BIOSENSING</span>
                  </div>
                  <h2 className="section-heading">
                    Synthesis of <mark className="hl hl--violet">Nanoparticles</mark> for{" "}
                    <mark className="hl hl--cyan">Biosensing</mark> Applications
                  </h2>

                  <div className="research-publication">
                    <div className="research-abstract">
                      <div className="research-head">
                        <Atom size={18} strokeWidth={1.8} aria-hidden="true" />
                        <span className="mono-label">Ag-Doped NiO Nanoparticles</span>
                      </div>
                      <p>
                        An undergraduate research project on the synthesis of pristine nickel oxide
                        (NiO) and silver-doped nickel oxide (Ag-doped NiO) nanoparticles for
                        potential biosensing applications.
                      </p>
                    </div>

                    <div className="research-status-grid">
                      <div className="status-col">
                        <span className="mono-label">COMPLETED WORK</span>
                        <ul>
                          <li>
                            Wet-chemical and sol-gel synthesis routes for NiO and Ag-doped NiO.
                          </li>
                          <li>
                            Designed the experimental synthesis protocol and reviewed the supporting
                            literature.
                          </li>
                        </ul>
                      </div>
                      <div className="status-col">
                        <span className="mono-label">IN PROGRESS</span>
                        <ul>
                          <li>XRD and FESEM characterisation is in progress.</li>
                          <li>
                            This is early-stage materials research, and no clinical validation is
                            implied.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <ChapterBridge page="research" onNavigate={handleNavigate} />
                </div>
              </section>
            </motion.div>
          )}

          {activePage === "startup" && (
            <motion.div
              key="startup"
              className="page-view-shell"
              initial={{ opacity: 0, scale: 0.988, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.992, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <section className="initiatives-section section-pad" id="startup">
                <div className="editorial-container">
                  <div className="section-topline">
                    <p className="eyebrow">[04] STARTUP &amp; VENTURES</p>
                    <span className="mono-tag">PRODUCTS · COMMUNITIES · MEDIA</span>
                  </div>
                  <h2 className="section-heading">
                    <mark className="hl hl--cyan">Products,</mark>{" "}
                    <mark className="hl hl--lime">communities</mark> and{" "}
                    <mark className="hl hl--violet">media.</mark>
                  </h2>

                  <div className="dossier-list">
                    <article className="dossier-row">
                      <div className="dossier-meta">
                        <span className="mono-label">[01] 2024</span>
                        <Compass size={16} aria-hidden="true" />
                      </div>
                      <div className="dossier-title">
                        <h3>OTG Adapter Case &amp; Product Distribution</h3>
                        <span className="mono-tag">PRODUCT &amp; DISTRIBUTION CASE</span>
                      </div>
                      <div className="dossier-body">
                        <p>
                          I identified a practical hardware gap around reliable OTG adapters used
                          with wired earphones, particularly for mobile gaming. I worked on the OTG
                          adapter case, evaluating supplier sourcing, unit readiness and product
                          distribution across the Delhi market.
                        </p>
                        <p className="initiative-note">
                          Evaluated as a pre-commercial product and distribution case with no retail
                          launch or sales figures claimed.
                        </p>
                      </div>
                    </article>

                    <article className="dossier-row">
                      <div className="dossier-meta">
                        <span className="mono-label">[02] COMMUNITY</span>
                        <Gamepad2 size={16} aria-hidden="true" />
                      </div>
                      <div className="dossier-title">
                        <h3>Kings Legion</h3>
                        <span className="mono-tag">GAMING &amp; ESPORTS COMMUNITY</span>
                      </div>
                      <div className="dossier-body">
                        <p>
                          I built and led a 10-person team for gaming, esports and content
                          initiatives at Kings Legion, learning team coordination, event
                          organisation and how digital communities sustain trust.
                        </p>
                      </div>
                    </article>

                    <article className="dossier-row">
                      <div className="dossier-meta">
                        <span className="mono-label">[03] MEDIA</span>
                        <Youtube size={16} aria-hidden="true" />
                      </div>
                      <div className="dossier-title">
                        <h3>YouTube &amp; Personal Blog</h3>
                        <span className="mono-tag">CONTENT CREATION &amp; WRITING</span>
                      </div>
                      <div className="dossier-body">
                        <p>
                          I publish videos on YouTube and written reflections on my blog. Creating in
                          public helps me clarify my thinking and connect with peers.
                        </p>
                        <div className="initiative-links">
                          <a
                            href="https://www.youtube.com/@AryanArunTumsare"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            YouTube Channel <ArrowUpRight size={14} />
                          </a>
                          <a
                            href="https://aryanaruntumsare.blogspot.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Personal Blog <ArrowUpRight size={14} />
                          </a>
                        </div>
                      </div>
                    </article>
                  </div>
                  <ChapterBridge page="startup" onNavigate={handleNavigate} />
                </div>
              </section>
            </motion.div>
          )}

          {activePage === "skills" && (
            <motion.div
              key="skills"
              className="page-view-shell"
              initial={{ opacity: 0, scale: 0.988, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.992, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <section className="skills-section section-pad" id="skills">
                <div className="editorial-container">
                  <div className="section-topline">
                    <p className="eyebrow">[05] SKILLS &amp; CAPABILITIES</p>
                    <span className="mono-tag">
                      BUILT WITH · APPLIED · WORKING KNOWLEDGE · EXPLORING
                    </span>
                  </div>
                  <h2 className="section-heading">
                    Tools grounded in <mark className="hl hl--lime">actual use.</mark>
                  </h2>

                  <div className="skills-index-grid">
                    {skillGroups.map((group, gIdx) => (
                      <div key={group.title} className="skill-index-block">
                        <div className="skill-index-head">
                          <span className="mono-label">[0{gIdx + 1}]</span>
                          <h3>{group.title}</h3>
                        </div>
                        <ul className="skill-list">
                          {group.items.map((item) => (
                            <li key={item.name} className="skill-row">
                              <span className="skill-name">{item.name}</span>
                              <span
                                className={`skill-level skill-level--${item.level
                                  .toLowerCase()
                                  .replace(/\s+/g, "-")}`}
                              >
                                {item.level}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="languages-strip">
                    <span className="mono-label">SPOKEN LANGUAGES</span>
                    <p>English (C2) · Hindi (C2) · German (B1) · Marathi (B1)</p>
                  </div>
                  <ChapterBridge page="skills" onNavigate={handleNavigate} />
                </div>
              </section>
            </motion.div>
          )}

          {activePage === "about" && (
            <motion.div
              key="about"
              className="page-view-shell"
              initial={{ opacity: 0, scale: 0.988, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.992, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <section className="about-section section-pad" id="about">
                <div className="editorial-container">
                  <div className="section-topline">
                    <p className="eyebrow">[06] ABOUT</p>
                    <span className="mono-tag">ACADEMIC FOUNDATION · PERSPECTIVE</span>
                  </div>

                  <div className="about-grid">
                    <div className="about-lead-col">
                      <h2 className="section-heading">
                        Different <mark className="hl hl--cyan">questions,</mark> one shared{" "}
                        <mark className="hl hl--lime">discipline.</mark>
                      </h2>
                      <div className="about-credentials">
                        <div className="credential-row">
                          <span className="mono-label">2022–2026</span>
                          <p>B.Sc. Physical Science (Hons.) — Hindu College, University of Delhi</p>
                        </div>
                        <div className="credential-row">
                          <span className="mono-label">ONGOING</span>
                          <p>Pursuing an M.Sc. in Physics and an M.A. in Economics</p>
                        </div>
                        <div className="credential-row">
                          <span className="mono-label">MILESTONES</span>
                          <p>
                            Class X (91.4%) · Class XII (86%) · JEE qualified · CUET-UG top 1
                            percentile
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="about-story-col">
                      <p className="about-lead-paragraph">
                        My academic foundation is a four-year undergraduate programme in Physical
                        Science (Honours), covering Physics and Mathematics, at Hindu College,
                        University of Delhi. I&apos;m continuing it now across an M.Sc. in Physics
                        and an M.A. in Economics.
                      </p>
                      <p>
                        Along the way, curiosity refused to stay inside one syllabus. Questions about
                        how physical systems behave naturally carried over into how financial
                        markets price uncertainty, how Python and generative AI compress hours of
                        research and how communities and products take shape in the real world.
                      </p>
                      <p>
                        Whether I&apos;m synthesising nanomaterials in a lab, evaluating an
                        early-stage business, studying an adapter gap for gamers or watching ninety
                        minutes of football, my habit stays the same: observe closely, question
                        assumptions and build something testable.
                      </p>
                    </div>
                  </div>

                  {/* Black-bordered vertical-divided stats strip */}
                  <div className="wks-stat-strip" aria-label="Verified portfolio metrics">
                    <div className="wks-stat-cell">
                      <div className="wks-stat-top">
                        <span className="mono-label">STAT</span>
                        <span className="mono-tag">[01]</span>
                      </div>
                      <p className="wks-stat-num">20+</p>
                      <p className="wks-stat-desc">
                        STARTUPS EVALUATED ON VALUATION AND PEER BENCHMARKING AT MARQUEE EQUITY.
                      </p>
                    </div>
                    <div className="wks-stat-cell">
                      <div className="wks-stat-top">
                        <span className="mono-label">STAT</span>
                        <span className="mono-tag">[02]</span>
                      </div>
                      <p className="wks-stat-num">25+</p>
                      <p className="wks-stat-desc">
                        SMES ANALYSED ACROSS FINANCIAL HEALTH AND SECTOR DYNAMICS AT SAVVY MERIT.
                      </p>
                    </div>
                    <div className="wks-stat-cell">
                      <div className="wks-stat-top">
                        <span className="mono-label">STAT</span>
                        <span className="mono-tag">[03]</span>
                      </div>
                      <p className="wks-stat-num">200+</p>
                      <p className="wks-stat-desc">
                        PAGE ANNUAL REPORTS PROCESSED THROUGH THE PYTHON &amp; GEMINI WORKFLOW.
                      </p>
                    </div>
                    <div className="wks-stat-cell">
                      <div className="wks-stat-top">
                        <span className="mono-label">STAT</span>
                        <span className="mono-tag">[04]</span>
                      </div>
                      <p className="wks-stat-num">10</p>
                      <p className="wks-stat-desc">
                        PERSON TEAM LED ACROSS ESPORTS AND CONTENT INITIATIVES AT KINGS LEGION.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="beyond-section section-pad" id="beyond">
                <div className="editorial-container">
                  <p className="eyebrow">BEYOND THE WORK</p>
                  <h2 className="section-heading">Interests outside academics and work.</h2>

                  <div className="beyond-triptych">
                    <article className="beyond-frame">
                      <div className="beyond-frame-top">
                        <span className="mono-label">[01]</span>
                        <Gamepad2 size={18} strokeWidth={1.6} aria-hidden="true" />
                      </div>
                      <h3>Playing Esports</h3>
                      <p>
                        Competitive gaming sharpened my instinct for fast decisions with incomplete
                        information and taught me to communicate as a team. It led directly to Kings
                        Legion and the 2024 OTG idea.
                      </p>
                    </article>

                    <article className="beyond-frame">
                      <div className="beyond-frame-top">
                        <span className="mono-label">[02]</span>
                        <Trophy size={18} strokeWidth={1.6} aria-hidden="true" />
                      </div>
                      <h3>Watching Football</h3>
                      <p>
                        I&apos;m drawn to the geometry of space, pressing triggers and tactical
                        adjustments over ninety minutes. It&apos;s systems thinking played out in
                        real time.
                      </p>
                    </article>

                    <article className="beyond-frame">
                      <div className="beyond-frame-top">
                        <span className="mono-label">[03]</span>
                        <Code2 size={18} strokeWidth={1.6} aria-hidden="true" />
                      </div>
                      <h3>Watching Cricket</h3>
                      <p>
                        I follow match momentum, the risk trade-offs across formats and how reading
                        conditions patiently rewards long-horizon discipline.
                      </p>
                    </article>
                  </div>
                  <ChapterBridge page="about" onNavigate={handleNavigate} />
                </div>
              </section>
            </motion.div>
          )}

          {activePage === "contact" && (
            <motion.div
              key="contact"
              className="page-view-shell"
              initial={{ opacity: 0, scale: 0.988, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.992, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <section className="contact-section section-pad" id="contact">
                <div className="contact-halftone-strip" aria-hidden="true">
                  <HalftoneCanvas variant="violet" theme={theme} />
                </div>

                <div className="editorial-container">
                  <p className="eyebrow">[07] RESUME &amp; CONTACT</p>
                  <h2 className="contact-heading">
                    Open to thoughtful conversations and{" "}
                    <mark className="hl hl--lime">collaborations.</mark>
                  </h2>
                  <p className="contact-copy">
                    I&apos;m open to research collaborations, finance and technology roles, and
                    conversations about science, markets and AI.
                  </p>
                  <div className="contact-actions">
                    <a className="contact-cta" href="mailto:aryantumsare2003@gmail.com">
                      aryantumsare2003@gmail.com <ArrowUpRight size={17} />
                    </a>
                    <a
                      className="contact-resume-btn"
                      href="/resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FileText size={15} /> Open Resume (PDF)
                    </a>
                  </div>
                  <ChapterBridge page="contact" onNavigate={handleNavigate} />
                </div>
              </section>

              <footer className="footer">
                <div className="editorial-container footer-layout">
                  <div className="footer-brand">
                    <p className="footer-name">© {new Date().getFullYear()} ARYAN ARUN TUMSARE</p>
                    <p className="footer-tagline">
                      I study systems. I analyse markets. I build tools.
                    </p>
                  </div>

                  <div className="footer-groups">
                    <div className="footer-group">
                      <span className="mono-label">PERSONAL PROFILES</span>
                      <div className="socials">
                        <a
                          href="https://www.linkedin.com/in/aryan-arun-tumsare/"
                          aria-label="LinkedIn"
                          title="LinkedIn"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Linkedin size={16} />
                        </a>
                        <a
                          href="https://github.com/AryanArunTumsare"
                          aria-label="GitHub"
                          title="GitHub"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github size={16} />
                        </a>
                        <a
                          href="https://www.youtube.com/@AryanArunTumsare"
                          aria-label="YouTube"
                          title="YouTube"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Youtube size={16} />
                        </a>
                        <a
                          href="https://www.instagram.com/aryanaruntumsare"
                          aria-label="Instagram"
                          title="Instagram"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Instagram size={16} />
                        </a>
                        <a
                          href="https://www.facebook.com/aryanaruntumsare"
                          aria-label="Facebook"
                          title="Facebook"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Facebook size={16} />
                        </a>
                        <a
                          href="https://x.com/AryanTumsare"
                          aria-label="X"
                          title="X"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                          </svg>
                        </a>
                        <a
                          href="https://aryanaruntumsare.blogspot.com/"
                          aria-label="Blog"
                          title="Blog"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <BookOpen size={16} />
                        </a>
                        <a
                          href="https://www.reddit.com/user/AryanArunTumsare/"
                          aria-label="Reddit"
                          title="Reddit"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <circle cx="12" cy="14" r="7" />
                            <circle cx="9.5" cy="13.5" r="1" fill="currentColor" stroke="none" />
                            <circle cx="14.5" cy="13.5" r="1" fill="currentColor" stroke="none" />
                            <path d="M9.5 16.8c.7.6 1.6.9 2.5.9s1.8-.3 2.5-.9" />
                            <path d="M12 7l1.8-3.8 3.2.7" />
                            <circle cx="18.2" cy="4.2" r="1.2" />
                            <path d="M5.2 12.2a2 2 0 1 1 2.2-2.8" />
                            <path d="M18.8 12.2a2 2 0 1 0-2.2-2.8" />
                          </svg>
                        </a>
                        <a href="mailto:aryantumsare2003@gmail.com" aria-label="Email" title="Email">
                          <Mail size={16} />
                        </a>
                      </div>
                    </div>

                    <div className="footer-group">
                      <span className="mono-label">KINGS LEGION</span>
                      <p className="footer-kl-note">
                        Gaming &amp; Esports Community Initiative ·{" "}
                        <button
                          type="button"
                          className="footer-inline-link"
                          onClick={() => handleNavigate("startup")}
                        >
                          Learn more
                        </button>
                      </p>
                    </div>
                  </div>
                </div>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
