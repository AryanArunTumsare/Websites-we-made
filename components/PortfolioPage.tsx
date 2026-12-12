import { ArrowRight, ArrowUpRight, FileText, Github, Linkedin, Mail, Youtube } from "lucide-react";
import { CONTACT_EMAIL, RESUME_URL, SOCIAL_LINKS } from "@/lib/site";
import HeroPortraitVisual from "./HeroPortraitVisual";
import Navigation from "./Navigation";
import Reveal from "./Reveal";

const SELECTED_WORK = [
  {
    index: "01",
    title: "Gemini Equity Research Tool",
    outcome:
      "I built a four-module Python and Gemini workflow for 200+ page annual reports that cuts research prep time by 80%+ in my own testing.",
    tags: ["Python", "Gemini AI", "Equity Research"],
    href: "#technology",
    cta: "Read workflow",
  },
  {
    index: "02",
    title: "Marquee Equity — Investment Banking Intern",
    outcome:
      "From Jul 2025 to Jan 2026, I evaluated 20+ startups on valuation, peer benchmarking and unit economics.",
    tags: ["Valuation", "Benchmarking", "Jul 2025 – Jan 2026"],
    href: "#finance",
    cta: "View finance work",
  },
  {
    index: "03",
    title: "NiO & Ag-Doped NiO Nanoparticles",
    outcome:
      "I completed wet-chemical and sol-gel synthesis for biosensing research; XRD and FESEM characterisation is in progress.",
    tags: ["Nanomaterials", "Sol-Gel", "In Progress"],
    href: "#research",
    cta: "View research",
  },
] as const;

const PIPELINE_STEPS = [
  {
    step: "01",
    label: "Input",
    detail: "200+ page annual reports",
  },
  {
    step: "02",
    label: "Extraction & parsing",
    detail: "Financials, MD&A and footnotes",
  },
  {
    step: "03",
    label: "Structured synthesis",
    detail: "Gemini-assisted section summaries",
  },
  {
    step: "04",
    label: "Analyst review loop",
    detail: "Manual checks against primary tables",
  },
  {
    step: "05",
    label: "Research brief",
    detail: "Structured first-pass summary",
  },
] as const;

const SKILL_GROUPS = [
  {
    index: "01",
    heading: "Programming",
    items: [
      { name: "Python", tag: "Built with" },
      { name: "Git & GitHub", tag: "Built with" },
    ],
  },
  {
    index: "02",
    heading: "AI",
    items: [
      { name: "Gemini API & Prompt Workflows", tag: "Built with" },
      { name: "Document Analysis Pipelines", tag: "Built with" },
      { name: "Annual Report Parsing", tag: "Built with" },
    ],
  },
  {
    index: "03",
    heading: "Finance",
    items: [
      { name: "Startup & SME Evaluation", tag: "Applied" },
      { name: "Valuation & Benchmarking", tag: "Applied" },
      { name: "Equity & Market Research", tag: "Applied" },
    ],
  },
  {
    index: "04",
    heading: "Research",
    items: [
      { name: "Wet-Chemical / Sol-Gel Synthesis", tag: "Applied" },
      { name: "Ag-Doped NiO Nanomaterials", tag: "Applied" },
    ],
  },
] as const;

export default function PortfolioPage() {
  return (
    <>
      <Navigation />

      <main id="main-content" tabIndex={-1}>
        {/* HERO */}
        <section id="top" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-eyebrow">NEW DELHI · PHYSICS · FINANCE · AI</p>
              <h1 className="hero-title">I study systems. I analyse markets. I build tools.</h1>
              <p className="hero-subtitle">
                B.Sc. Physical Science (Hons.), Hindu College, University of Delhi. Now pursuing an
                M.Sc. in Physics and an M.A. in Economics.
              </p>
              <div className="hero-actions">
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <FileText size={15} aria-hidden="true" />
                  <span>View resume</span>
                </a>
                <a href="#contact" className="btn-secondary">
                  <span>Get in touch</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="hero-media">
              <HeroPortraitVisual />
            </div>
          </div>
        </section>

        {/* SELECTED WORK */}
        <section id="work" className="section work-section" aria-labelledby="work-heading">
          <div className="container">
            <div className="section-topline">
              <span className="section-index">01 / SELECTED WORK</span>
              <h2 id="work-heading" className="section-title">
                Selected Work
              </h2>
            </div>

            <div className="work-grid">
              {SELECTED_WORK.map((project) => (
                <article key={project.title} className="arch-card work-card">
                  <div>
                    <div className="card-kicker-row">
                      <span className="mono-code">{project.index}</span>
                    </div>
                    <h3 className="card-title">{project.title}</h3>
                    <p className="card-text">{project.outcome}</p>
                    <ul className="tag-row" aria-label={`${project.title} tags`}>
                      {project.tags.map((tag) => (
                        <li key={tag} className="arch-tag">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a href={project.href} className="inline-action">
                    <span>{project.cta}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FINANCE AND MARKETS */}
        <section id="finance" className="section" aria-labelledby="finance-heading">
          <div className="container">
            <Reveal>
              <div className="section-topline">
                <span className="section-index">02 / FINANCE &amp; MARKETS</span>
                <h2 id="finance-heading" className="section-title">
                  Valuation research and active market practice.
                </h2>
              </div>

              <div className="split-editorial-grid">
                <div className="ledger-list">
                  <article className="ledger-entry">
                    <div className="entry-head">
                      <span className="mono-code">JUL 2025 – JAN 2026</span>
                      <span className="arch-tag">INVESTMENT BANKING</span>
                    </div>
                    <h3 className="card-title">Marquee Equity — Investment Banking Intern</h3>
                    <p className="card-text">
                      I evaluated 20+ startups across valuation, peer benchmarking and investment
                      research, focusing on unit economics and market positioning.
                    </p>
                  </article>

                  <article className="ledger-entry">
                    <div className="entry-head">
                      <span className="mono-code">JUL – AUG 2025</span>
                      <span className="arch-tag">SME RESEARCH</span>
                    </div>
                    <h3 className="card-title">Savvy Merit — Finance Research Analyst</h3>
                    <p className="card-text">
                      I analysed 25+ SMEs across business performance, financial health and sector
                      dynamics to support investment and commercial research.
                    </p>
                  </article>
                </div>

                <aside className="contrast-panel">
                  <span className="mono-code contrast-code">TRADING APPROACH</span>
                  <h3 className="card-title contrast-title">Personal &amp; Proprietary Trading</h3>
                  <p className="contrast-copy">
                    Alongside fundamental research, I trade personal and proprietary accounts. I
                    focus on longer-horizon positions rather than relying only on scalping. For
                    equity indices, I combine macro context with investor positioning, and I keep
                    separate frameworks for gold and cryptocurrency based on how each market behaves.
                  </p>
                </aside>
              </div>
            </Reveal>
          </div>
        </section>

        {/* TECHNOLOGY AND AI */}
        <section id="technology" className="section" aria-labelledby="tech-heading">
          <div className="container">
            <Reveal>
              <div className="section-topline section-topline-row">
                <div>
                  <span className="section-index">03 / TECHNOLOGY &amp; AI</span>
                  <h2 id="tech-heading" className="section-title">
                    Python &amp; Gemini Equity Research Automation
                  </h2>
                </div>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Github size={15} aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>

              <div className="arch-card pipeline-box">
                <p className="mono-code">FOUR-MODULE PIPELINE</p>
                <ol className="pipeline-flow" aria-label="Equity research automation pipeline">
                  {PIPELINE_STEPS.map((node) => (
                    <li key={node.step} className="pipeline-node">
                      <span className="mono-code">{node.step}</span>
                      <strong className="pipeline-label">{node.label}</strong>
                      <span className="pipeline-detail">{node.detail}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="two-col-grid">
                <article className="arch-card">
                  <span className="mono-code">PROBLEM &amp; OBJECTIVE</span>
                  <h3 className="card-title">Accelerating first-pass reading</h3>
                  <p className="card-text">
                    Reading 200+ page annual reports manually slows down early valuation work. I
                    built a four-module Python and Gemini AI workflow to extract and structure key
                    disclosures while keeping final analytical judgement with a person.
                  </p>
                </article>

                <article className="arch-card">
                  <span className="mono-code">RESULTS &amp; LIMITATIONS</span>
                  <h3 className="card-title">Verified gains, manual checks</h3>
                  <p className="card-text">
                    In my own testing, the pipeline cut initial research prep time by more than
                    80%. All generated briefs still need manual checking against primary financial
                    tables and footnotes. I will publish a code walkthrough once the repository is
                    ready.
                  </p>
                </article>
              </div>

              <div className="screenshot-slot" aria-label="Project screenshot placeholder">
                <span className="mono-code">[ADD SCREENSHOT]</span>
                <p className="card-text">
                  Placeholder for workflow terminal output or demo GIF.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* RESEARCH */}
        <section id="research" className="section" aria-labelledby="research-heading">
          <div className="container">
            <Reveal>
              <div className="section-topline">
                <span className="section-index">04 / RESEARCH</span>
                <h2 id="research-heading" className="section-title">
                  Synthesis of Nanoparticles for Biosensing Applications
                </h2>
                <p className="section-lead">
                  Undergraduate materials research on pristine nickel oxide (NiO) and silver-doped
                  nickel oxide (Ag-doped NiO) nanoparticles.
                </p>
              </div>

              <div className="two-col-grid">
                <article className="arch-card">
                  <span className="mono-code">COMPLETED</span>
                  <ul className="clean-list">
                    <li>
                      Wet-chemical and sol-gel synthesis routes for pristine NiO and Ag-doped NiO
                      nanoparticles.
                    </li>
                    <li>Experimental synthesis protocol design and supporting literature review.</li>
                  </ul>
                </article>

                <article className="arch-card">
                  <span className="mono-code">IN PROGRESS &amp; SCOPE</span>
                  <ul className="clean-list">
                    <li>XRD and FESEM structural and morphological characterisation.</li>
                    <li>
                      Early-stage materials research only; no clinical validation or diagnostic
                      readiness is implied.
                    </li>
                  </ul>
                </article>
              </div>
            </Reveal>
          </div>
        </section>

        {/* INITIATIVES */}
        <section id="initiatives" className="section" aria-labelledby="initiatives-heading">
          <div className="container">
            <Reveal>
              <div className="section-topline">
                <span className="section-index">05 / INITIATIVES</span>
                <h2 id="initiatives-heading" className="section-title">
                  Communities, media and field exploration.
                </h2>
              </div>

              <div className="two-col-grid">
                <article className="arch-card">
                  <span className="mono-code">LEADERSHIP</span>
                  <h3 className="card-title">Kings Legion</h3>
                  <p className="card-text">
                    I built and led a 10-person team for gaming, esports and content initiatives,
                    handling coordination, events and community operations.
                  </p>
                </article>

                <article className="arch-card">
                  <span className="mono-code">MEDIA &amp; WRITING</span>
                  <h3 className="card-title">YouTube &amp; Blog</h3>
                  <p className="card-text">
                    I publish videos on YouTube and written notes on my blog.
                  </p>
                  <div className="inline-links">
                    <a
                      href={SOCIAL_LINKS.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-action"
                    >
                      <span>YouTube</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <a
                      href={SOCIAL_LINKS.blog}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-action"
                    >
                      <span>Blog</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </div>

              <div className="otg-strip">
                <span className="mono-code">2024</span>
                <p className="card-text">
                  <strong>OTG adapter exploration:</strong> I studied supplier sourcing and local
                  Delhi market demand for wired-earphone gaming adapters as a pre-launch product
                  exploration, with no commercial launch or sales figures.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section" aria-labelledby="about-heading">
          <div className="container">
            <Reveal>
              <div className="section-topline">
                <span className="section-index">06 / ABOUT</span>
                <h2 id="about-heading" className="section-title">
                  Background &amp; Perspective
                </h2>
              </div>

              <div className="arch-card about-layout">
                <p className="about-story">
                  Studying physics trained me to test assumptions from first principles. I apply
                  that same habit across equity research, Python tools for financial analysis and
                  nanomaterials synthesis—read the primary numbers, inspect edge cases and build
                  things that hold up under scrutiny.
                </p>

                <dl className="facts-ledger">
                  <div className="fact-row">
                    <dt>Education</dt>
                    <dd>
                      B.Sc. Physical Science (Hons.) in Physics and Mathematics, Hindu College,
                      University of Delhi (2022–2026); pursuing an M.Sc. in Physics and an M.A. in
                      Economics. Class X (91.4%), Class XII (86%), JEE qualified, CUET-UG top 1
                      percentile.
                    </dd>
                  </div>
                  <div className="fact-row">
                    <dt>Interests</dt>
                    <dd>Esports, football and cricket.</dd>
                  </div>
                  <div className="fact-row">
                    <dt>Languages</dt>
                    <dd>English (C2), Hindi (C2), German (B1), Marathi (B1).</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section" aria-labelledby="skills-heading">
          <div className="container">
            <Reveal>
              <div className="section-topline">
                <span className="section-index">07 / SKILLS</span>
                <h2 id="skills-heading" className="section-title">
                  Applied Capabilities
                </h2>
              </div>

              <div className="two-col-grid">
                {SKILL_GROUPS.map((group) => (
                  <article key={group.heading} className="arch-card">
                    <div className="skill-card-head">
                      <span className="mono-code">{group.index}</span>
                      <h3 className="card-title">{group.heading}</h3>
                    </div>
                    <ul className="skill-list">
                      {group.items.map((item) => (
                        <li key={item.name} className="skill-row">
                          <span className="skill-name">{item.name}</span>
                          <span className="arch-tag">{item.tag}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
          <div className="container">
            <Reveal>
              <div className="contrast-panel contact-panel">
                <span className="mono-code contrast-code">08 / CONTACT</span>
                <h2 id="contact-heading" className="section-title contrast-title">
                  Get in touch
                </h2>
                <p className="contrast-copy">
                  Open to equity research, quantitative/AI tooling and research conversations.
                </p>
                <p className="contact-email-row">
                  <a href={`mailto:${CONTACT_EMAIL}`} className="contact-email-link">
                    <Mail size={16} aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </p>
                <div className="contact-actions">
                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-contrast-primary"
                  >
                    <FileText size={15} aria-hidden="true" />
                    <span>Resume (PDF)</span>
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-contrast-secondary"
                  >
                    <Linkedin size={15} aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-contrast-secondary"
                  >
                    <Github size={15} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-contrast-secondary"
                  >
                    <Youtube size={15} aria-hidden="true" />
                    <span>YouTube</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-copy">© 2026 ARYAN ARUN TUMSARE</p>
          <div className="footer-links">
            <a href={`mailto:${CONTACT_EMAIL}`}>Email</a>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
