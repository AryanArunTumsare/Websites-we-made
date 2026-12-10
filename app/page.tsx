import Hero from "@/components/Hero";
import HeroMotion from "@/components/HeroMotion";
import JourneyTimeline from "@/components/JourneyTimeline";
import Navigation from "@/components/Navigation";
import Reveal from "@/components/Reveal";
import SectionBackdropMotion from "@/components/SectionBackdropMotion";
import {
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
      { name: "Startup & SME Evaluation", level: "Built with" },
      { name: "Valuation & Benchmarking", level: "Built with" },
      { name: "Equity & Market Research", level: "Built with" },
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
      { name: "Wet-Chemical / Sol-Gel Synthesis", level: "Built with" },
      { name: "Ag-Doped NiO Nanomaterials", level: "Built with" },
      { name: "Biosensing Literature Review", level: "Working knowledge" },
      { name: "XRD & FESEM Interpretation", level: "Exploring" },
    ],
  },
  {
    title: "Creative & Content Skills",
    items: [
      { name: "Video & YouTube Publishing", level: "Built with" },
      { name: "Long-Form Blogging", level: "Built with" },
      { name: "Community Coordination", level: "Built with" },
      { name: "Product Gap Observation", level: "Working knowledge" },
    ],
  },
] as const;

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Navigation />
      <HeroMotion />
      <SectionBackdropMotion />
      <Hero />

      {/* 02. Curved Scroll-Driven Timeline (Warm Mineral) */}
      <JourneyTimeline />

      {/* 03. Personal Introduction & Academic Foundation (Warm Mineral) */}
      <section className="about-section section-pad" id="about" data-surface="light">
        <svg
          className="section-motif section-motif--right"
          viewBox="0 0 320 320"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="160" cy="160" r="136" stroke="currentColor" strokeWidth="1" />
          <circle cx="160" cy="160" r="92" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <ellipse cx="160" cy="160" rx="136" ry="52" transform="rotate(-24 160 160)" stroke="currentColor" strokeWidth="1" />
        </svg>
        <div className="editorial-container">
          <Reveal>
            <p className="eyebrow">ABOUT</p>
            <div className="about-grid">
              <div className="about-lead-col">
                <h2 className="section-heading">Different questions, one shared discipline.</h2>
                <div className="about-credentials">
                  <div className="credential-row">
                    <span className="mono-label">2022–2026</span>
                    <p>B.Sc. Physical Science (Hons.) — Hindu College, University of Delhi</p>
                  </div>
                  <div className="credential-row">
                    <span className="mono-label">ONGOING</span>
                    <p>Pursuing M.Sc. Physics &amp; M.A. Economics</p>
                  </div>
                  <div className="credential-row">
                    <span className="mono-label">MILESTONES</span>
                    <p>Class X (91.4%) · Class XII (86%) · JEE Qualified · CUET-UG Top 1%ile</p>
                  </div>
                </div>
              </div>

              <div className="about-story-col">
                <p className="about-lead-paragraph">
                  My academic foundation began in a four-year undergraduate programme in Physical
                  Science (Honours) covering Physics and Mathematics at Hindu College, University of
                  Delhi—and continues today across both M.Sc. Physics and M.A. Economics.
                </p>
                <p>
                  Along the way, curiosity refused to stay inside one syllabus. Questions about how
                  physical systems behave naturally carried over into how financial markets price
                  uncertainty, how Python and generative AI compress hours of research, and how
                  communities and products take shape in the real world.
                </p>
                <p>
                  Whether synthesizing nanomaterials in a laboratory, evaluating an early-stage
                  business, studying an adapter gap for gamers, or following ninety minutes of
                  football, the habit remains consistent: observe closely, question assumptions, and
                  build something testable.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04. Finance & Markets (Carbon) */}
      <section className="finance-section section-pad" id="finance" data-surface="dark">
        <svg
          className="section-motif section-motif--left"
          viewBox="0 0 360 220"
          fill="none"
          aria-hidden="true"
        >
          <path d="M10 180 L76 142 L134 158 L206 94 L272 114 L348 36" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 202 L92 174 L168 184 L240 132 L348 82" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
        </svg>
        <div className="editorial-container">
          <Reveal>
            <div className="section-topline">
              <p className="eyebrow">FINANCE &amp; MARKETS</p>
              <span className="mono-tag">VALUATION · RESEARCH · TRADING</span>
            </div>
            <h2 className="section-heading">Understanding value from two angles.</h2>
          </Reveal>

          <div className="finance-grid">
            <Reveal>
              <div className="finance-experience-col">
                <p className="subsection-kicker">INSTITUTIONAL &amp; RESEARCH EXPOSURE</p>
                <article className="editorial-entry">
                  <div className="entry-meta">
                    <span className="mono-label">JUL 2025 – JAN 2026</span>
                    <span className="mono-pill">INVESTMENT BANKING</span>
                  </div>
                  <h3>Marquee Equity — Investment Banking Intern</h3>
                  <p>
                    Evaluated 20+ startups across valuation, peer benchmarking, and investment
                    research—building structured conviction around unit economics and market
                    positioning.
                  </p>
                </article>

                <article className="editorial-entry">
                  <div className="entry-meta">
                    <span className="mono-label">JUL – AUG 2025</span>
                    <span className="mono-pill">SME RESEARCH</span>
                  </div>
                  <h3>Savvy Merit — Finance Research Analyst</h3>
                  <p>
                    Analysed 25+ SMEs across business performance, financial health, and sector
                    dynamics to support investment and commercial research.
                  </p>
                </article>
              </div>
            </Reveal>

            <Reveal>
              <div className="finance-trading-col">
                <div className="trading-panel">
                  <div className="trading-panel-head">
                    <TrendingUp size={17} strokeWidth={1.7} aria-hidden="true" />
                    <span className="mono-label">PERSONAL &amp; PROPRIETARY TRADING</span>
                  </div>
                  <h3>Market mechanics over noise.</h3>
                  <p className="trading-intro">
                    Alongside fundamental research, I trade actively across both personal accounts
                    and proprietary trading accounts—treating markets as a live laboratory for
                    discipline, structure, and risk framing.
                  </p>

                  <div className="trading-matrix" aria-label="Trading approach summary">
                    <div className="matrix-row">
                      <span className="mono-label">TIMEFRAME</span>
                      <p>Prefer longer-horizon trades rather than relying exclusively on scalping.</p>
                    </div>
                    <div className="matrix-row">
                      <span className="mono-label">INDICES</span>
                      <p>
                        Mechanics-driven approach combining broader market information, macro
                        context, and investor positioning views.
                      </p>
                    </div>
                    <div className="matrix-row">
                      <span className="mono-label">GOLD &amp; CRYPTO</span>
                      <p>
                        Distinct analytical frameworks tailored to gold and cryptocurrency behaviour
                        rather than uniform rules.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05. Technology & AI Case Study (Graphite) */}
      <section className="tech-section section-pad" id="technology" data-surface="dark">
        <svg
          className="section-motif section-motif--right"
          viewBox="0 0 300 300"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="70" cy="80" r="6" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="220" cy="60" r="6" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="150" cy="150" r="8" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="80" cy="230" r="6" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="240" cy="220" r="6" stroke="currentColor" strokeWidth="1.2" />
          <path d="M76 84 L142 144 M214 66 L156 144 M144 156 L86 224 M158 156 L234 214 M76 80 L214 60" stroke="currentColor" strokeWidth="1" />
        </svg>
        <div className="editorial-container">
          <Reveal>
            <div className="section-topline">
              <p className="eyebrow">TECHNOLOGY &amp; AI</p>
              <a
                className="mono-link"
                href="https://github.com/AryanArunTumsare"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/AryanArunTumsare <ArrowUpRight size={14} />
              </a>
            </div>
            <h2 className="section-heading">Python + Gemini AI Equity Research Automation.</h2>
          </Reveal>

          <div className="case-study-grid">
            <Reveal>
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
                    x="16"
                    y="72"
                    width="164"
                    height="136"
                    rx="10"
                    fill="#17131F"
                    stroke="rgba(240,236,227,0.2)"
                  />
                  <text x="34" y="106" fill="#B99B67" fontSize="10" fontFamily="monospace">
                    01 · INPUT
                  </text>
                  <text x="34" y="136" fill="#F0ECE3" fontSize="15" fontWeight="600">
                    Annual Reports
                  </text>
                  <text x="34" y="160" fill="#A6A7AA" fontSize="12">
                    200+ pages per filing
                  </text>
                  <text x="34" y="182" fill="#A6A7AA" fontSize="11">
                    Financials · MD&amp;A · Notes
                  </text>

                  <path
                    d="M 180 140 L 234 140"
                    stroke="#B99B67"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <polygon points="234,135 244,140 234,145" fill="#B99B67" />

                  <rect
                    x="244"
                    y="40"
                    width="172"
                    height="200"
                    rx="12"
                    fill="#17131F"
                    stroke="#B99B67"
                    strokeOpacity="0.65"
                  />
                  <text x="262" y="72" fill="#B99B67" fontSize="10" fontFamily="monospace">
                    02 · PIPELINE
                  </text>
                  <text x="262" y="100" fill="#F0ECE3" fontSize="15" fontWeight="600">
                    Python + Gemini
                  </text>
                  <text x="262" y="124" fill="#A6A7AA" fontSize="12">
                    4 AI-assisted modules
                  </text>
                  <rect
                    x="262"
                    y="142"
                    width="136"
                    height="20"
                    rx="4"
                    fill="rgba(185,155,103,0.14)"
                  />
                  <text x="272" y="156" fill="#F0ECE3" fontSize="10" fontFamily="monospace">
                    Extraction &amp; Parsing
                  </text>
                  <rect
                    x="262"
                    y="168"
                    width="136"
                    height="20"
                    rx="4"
                    fill="rgba(185,155,103,0.14)"
                  />
                  <text x="272" y="182" fill="#F0ECE3" fontSize="10" fontFamily="monospace">
                    Structured Synthesis
                  </text>
                  <rect
                    x="262"
                    y="194"
                    width="136"
                    height="20"
                    rx="4"
                    fill="rgba(185,155,103,0.14)"
                  />
                  <text x="272" y="208" fill="#F0ECE3" fontSize="10" fontFamily="monospace">
                    Analyst Review Loop
                  </text>

                  <path
                    d="M 416 140 L 460 140"
                    stroke="#B99B67"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <polygon points="460,135 470,140 460,145" fill="#B99B67" />

                  <rect
                    x="470"
                    y="72"
                    width="154"
                    height="136"
                    rx="10"
                    fill="#17131F"
                    stroke="rgba(240,236,227,0.2)"
                  />
                  <text x="488" y="106" fill="#B99B67" fontSize="10" fontFamily="monospace">
                    03 · OUTCOME
                  </text>
                  <text x="488" y="136" fill="#F0ECE3" fontSize="15" fontWeight="600">
                    Research Brief
                  </text>
                  <text x="488" y="160" fill="#D6C39B" fontSize="12" fontWeight="600">
                    80%+ time reduction
                  </text>
                  <text x="488" y="182" fill="#A6A7AA" fontSize="11">
                    Reported first-pass gain
                  </text>
                </svg>

                <div className="case-metrics-strip">
                  <div>
                    <span className="metric-val">200+</span>
                    <span className="metric-lbl">Pages analysed per report</span>
                  </div>
                  <div>
                    <span className="metric-val">4</span>
                    <span className="metric-lbl">AI-assisted modules</span>
                  </div>
                  <div>
                    <span className="metric-val">80%+</span>
                    <span className="metric-lbl">Reported research-time reduction</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="case-study-details">
                <div className="cs-block">
                  <span className="mono-label">PROBLEM &amp; OBJECTIVE</span>
                  <p>
                    Reading 200+ page annual reports manually creates a bottleneck before real
                    valuation thinking even begins. The goal was to compress first-pass extraction
                    using Python and Gemini AI while keeping final analytical judgement human-led.
                  </p>
                </div>
                <div className="cs-block">
                  <span className="mono-label">TOOLS, PROCESS &amp; CONTRIBUTION</span>
                  <p>
                    Designed and built a four-module Python + Gemini AI workflow to ingest long
                    corporate filings, structure key disclosures, and surface material points for
                    company analysis.
                  </p>
                </div>
                <div className="cs-block">
                  <span className="mono-label">RESULTS &amp; LIMITATIONS</span>
                  <p>
                    Reported an 80%+ reduction in initial research preparation time across 200+ page
                    reports. Output still requires manual verification against primary tables and
                    footnotes; detailed module specifications and code walkthroughs remain withheld
                    until published cleanly.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 06. Physics & Scientific Research (Warm Mineral) */}
      <section className="research-section section-pad" id="research" data-surface="light">
        <svg
          className="section-motif section-motif--right"
          viewBox="0 0 320 280"
          fill="none"
          aria-hidden="true"
        >
          <polygon points="160,30 220,65 220,135 160,170 100,135 100,65" stroke="currentColor" strokeWidth="1" />
          <polygon points="220,135 280,170 280,240 220,275 160,240 160,170" stroke="currentColor" strokeWidth="1" />
          <polygon points="100,135 160,170 160,240 100,275 40,240 40,170" stroke="currentColor" strokeWidth="1" />
        </svg>
        <div className="editorial-container">
          <Reveal>
            <div className="section-topline">
              <p className="eyebrow">PHYSICS &amp; SCIENTIFIC RESEARCH</p>
              <span className="mono-tag">NANOMATERIALS · BIOSENSING</span>
            </div>
            <h2 className="section-heading">
              Synthesis of Various Nanoparticles for Biosensing Applications.
            </h2>
          </Reveal>

          <div className="research-publication">
            <Reveal>
              <div className="research-abstract">
                <div className="research-head">
                  <Atom size={18} strokeWidth={1.7} aria-hidden="true" />
                  <span className="mono-label">AG-DOPED NiO NANOPARTICLES</span>
                </div>
                <p>
                  Undergraduate scientific research investigating the synthesis of pristine nickel
                  oxide (NiO) and silver-doped nickel oxide (Ag-doped NiO) nanoparticles for
                  potential biosensing applications.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="research-status-grid">
                <div className="status-col">
                  <span className="mono-label">COMPLETED WORK</span>
                  <ul>
                    <li>Wet-chemical and sol-gel synthesis routes for NiO and Ag-doped NiO.</li>
                    <li>Experimental synthesis protocol framing and literature grounding.</li>
                  </ul>
                </div>
                <div className="status-col">
                  <span className="mono-label">PENDING ANALYSIS</span>
                  <ul>
                    <li>XRD and FESEM characterization plots awaiting final verification.</li>
                    <li>
                      Biomarker context, conference ranking, and manuscript details remain pending
                      confirmation—no clinical validation is implied.
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 07. Initiatives, Entrepreneurship & Content (Warm Mineral) */}
      <section className="initiatives-section section-pad" id="initiatives" data-surface="light">
        <div className="editorial-container">
          <Reveal>
            <p className="eyebrow">INITIATIVES &amp; CONTENT</p>
            <h2 className="section-heading">
              Experiments in products, communities and media.
            </h2>
          </Reveal>

          <div className="dossier-list">
            <Reveal>
              <article className="dossier-row">
                <div className="dossier-meta">
                  <span className="mono-label">2024</span>
                  <Compass size={16} aria-hidden="true" />
                </div>
                <div className="dossier-title">
                  <h3>Independent OTG Adapter E-Commerce Exploration</h3>
                  <span className="mono-tag">PRODUCT &amp; MARKET EXPERIMENT</span>
                </div>
                <div className="dossier-body">
                  <p>
                    Noticed a practical hardware gap around reliable OTG adapters used with wired
                    earphones—especially for mobile gaming. Investigated supplier sourcing and the
                    feasibility of bringing dependable adapters to the Delhi market as an
                    independent e-commerce experiment.
                  </p>
                  <p className="initiative-note">
                    Documented as a product and market exploration—no commercial launch or sales
                    figures are claimed.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal>
              <article className="dossier-row">
                <div className="dossier-meta">
                  <span className="mono-label">COMMUNITY</span>
                  <Gamepad2 size={16} aria-hidden="true" />
                </div>
                <div className="dossier-title">
                  <h3>Kings Legion</h3>
                  <span className="mono-tag">GAMING &amp; ESPORTS COMMUNITY</span>
                </div>
                <div className="dossier-body">
                  <p>
                    Built and led gaming and esports community initiatives under Kings
                    Legion—learning team coordination, event organization, and how digital
                    communities sustain trust.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal>
              <article className="dossier-row">
                <div className="dossier-meta">
                  <span className="mono-label">MEDIA</span>
                  <Youtube size={16} aria-hidden="true" />
                </div>
                <div className="dossier-title">
                  <h3>YouTube &amp; Personal Blog</h3>
                  <span className="mono-tag">CONTENT CREATION &amp; WRITING</span>
                </div>
                <div className="dossier-body">
                  <p>
                    Publishing video experiments on YouTube and written reflections on my blog—using
                    public creation as a way to clarify thinking and connect with peers.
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* 08. Beyond the Work (Warm Mineral) */}
      <section className="beyond-section section-pad" id="beyond" data-surface="light">
        <svg
          className="section-motif section-motif--right"
          viewBox="0 0 320 220"
          fill="none"
          aria-hidden="true"
        >
          <rect x="20" y="20" width="280" height="180" rx="8" stroke="currentColor" strokeWidth="1" />
          <line x1="160" y1="20" x2="160" y2="200" stroke="currentColor" strokeWidth="1" />
          <circle cx="160" cy="110" r="38" stroke="currentColor" strokeWidth="1" />
        </svg>
        <div className="editorial-container">
          <Reveal>
            <p className="eyebrow">BEYOND THE WORK</p>
            <h2 className="section-heading">Interests outside academics and work.</h2>
          </Reveal>

          <div className="beyond-triptych">
            <Reveal>
              <article className="beyond-frame">
                <div className="beyond-frame-top">
                  <span className="mono-label">01</span>
                  <Gamepad2 size={18} strokeWidth={1.6} aria-hidden="true" />
                </div>
                <h3>Playing Esports</h3>
                <p>
                  Competitive gaming sharpened my instinct for fast decision-making under incomplete
                  information and team communication—and directly led to Kings Legion and the 2024
                  OTG hardware observation.
                </p>
              </article>
            </Reveal>

            <Reveal>
              <article className="beyond-frame">
                <div className="beyond-frame-top">
                  <span className="mono-label">02</span>
                  <Trophy size={18} strokeWidth={1.6} aria-hidden="true" />
                </div>
                <h3>Watching Football</h3>
                <p>
                  Drawn to the spatial geometry, pressing triggers, and tactical adjustments over
                  ninety minutes—systems thinking played out in real time.
                </p>
              </article>
            </Reveal>

            <Reveal>
              <article className="beyond-frame">
                <div className="beyond-frame-top">
                  <span className="mono-label">03</span>
                  <Code2 size={18} strokeWidth={1.6} aria-hidden="true" />
                </div>
                <h3>Watching Cricket</h3>
                <p>
                  Following match momentum, risk trade-offs across formats, and how patient reading
                  of conditions rewards long-horizon discipline.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 09. Skills & Capabilities (Warm Mineral) */}
      <section className="skills-section section-pad" id="skills" data-surface="light">
        <div className="editorial-container">
          <Reveal>
            <div className="section-topline">
              <p className="eyebrow">SKILLS &amp; CAPABILITIES</p>
              <span className="mono-tag">BUILT WITH · WORKING KNOWLEDGE · EXPLORING</span>
            </div>
            <h2 className="section-heading">Tools grounded in actual use.</h2>
          </Reveal>

          <div className="skills-index-grid">
            {skillGroups.map((group) => (
              <Reveal key={group.title}>
                <div className="skill-index-block">
                  <div className="skill-index-head">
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
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="languages-strip">
              <span className="mono-label">SPOKEN LANGUAGES</span>
              <p>English (C2) · Hindi (C2) · German (B1) · Marathi (B1)</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. Contact & Resume + Footer (Carbon) */}
      <section className="contact-section section-pad" id="contact" data-surface="dark">
        <div className="editorial-container">
          <Reveal>
            <p className="eyebrow">RESUME &amp; CONTACT</p>
            <h2 className="contact-heading">
              Open to thoughtful conversations and collaborations.
            </h2>
            <p className="contact-copy">
              Available for research collaborations, finance and technology roles, and discussions
              across science, markets, and AI.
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
          </Reveal>
        </div>
      </section>

      <footer className="footer" data-surface="dark">
        <div className="editorial-container footer-layout">
          <div className="footer-brand">
            <p className="footer-name">© {new Date().getFullYear()} ARYAN ARUN TUMSARE</p>
            <p className="footer-tagline">Curious by nature. Driven to build.</p>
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
                <a href="#initiatives">Learn more</a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
