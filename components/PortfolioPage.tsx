import { ArrowRight, ArrowUpRight, FileText, Github, Linkedin, Mail, Youtube } from "lucide-react";
import { CONTACT_EMAIL, RESUME_URL, SOCIAL_LINKS } from "@/lib/site";
import Navigation from "./Navigation";
import Reveal from "./Reveal";

const SELECTED_WORK = [
  {
    title: "Gemini Equity Research Tool",
    outcome:
      "I built a Python and Gemini workflow for 200+ page annual reports that cuts research prep time by 80%+ in my own testing.",
    tags: ["Python", "Gemini AI", "Equity Research"],
    href: "#technology",
    cta: "Read workflow",
  },
  {
    title: "Marquee Equity — Investment Banking Intern",
    outcome:
      "From Jul 2025 to Jan 2026, I evaluated 20+ startups on valuation, peer benchmarking and unit economics.",
    tags: ["Valuation", "Benchmarking", "Jul 2025 – Jan 2026"],
    href: "#finance",
    cta: "View finance work",
  },
  {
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
    heading: "Programming",
    items: [
      { name: "Python", tag: "Built with" },
      { name: "Git & GitHub", tag: "Built with" },
    ],
  },
  {
    heading: "AI",
    items: [
      { name: "Gemini API & Prompt Workflows", tag: "Built with" },
      { name: "Document Analysis Pipelines", tag: "Built with" },
      { name: "Annual Report Parsing", tag: "Built with" },
    ],
  },
  {
    heading: "Finance",
    items: [
      { name: "Startup & SME Evaluation", tag: "Applied" },
      { name: "Valuation & Benchmarking", tag: "Applied" },
      { name: "Equity & Market Research", tag: "Applied" },
    ],
  },
  {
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
                  <FileText size={16} aria-hidden="true" />
                  <span>View resume</span>
                </a>
                <a href="#contact" className="btn-secondary">
                  <span>Get in touch</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="hero-media">
              <div className="avatar-frame">
                <img
                  src="/images/aryan-avatar.png"
                  width={864}
                  height={1152}
                  alt="Illustrated portrait of Aryan Arun Tumsare"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="avatar-img"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SELECTED WORK */}
        <section id="work" className="section work-section" aria-labelledby="work-heading">
          <div className="container">
            <div className="section-header">
              <h2 id="work-heading" className="section-title">
                Selected Work
              </h2>
            </div>

            <div className="work-grid">
              {SELECTED_WORK.map((project) => (
                <article key={project.title} className="card work-card">
                  <div className="work-card-body">
                    <h3 className="card-title">{project.title}</h3>
                    <p className="card-text">{project.outcome}</p>
                    <ul className="chip-list" aria-label={`${project.title} topics`}>
                      {project.tags.map((tag) => (
                        <li key={tag} className="chip">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a href={project.href} className="card-link">
                    <span>{project.cta}</span>
                    <ArrowRight size={15} aria-hidden="true" />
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
              <div className="section-header">
                <h2 id="finance-heading" className="section-title">
                  Finance &amp; Markets
                </h2>
              </div>

              <div className="two-col-grid">
                <div className="stack-list">
                  <article className="card">
                    <div className="entry-head">
                      <h3 className="card-title">Marquee Equity — Investment Banking Intern</h3>
                      <span className="meta-date">Jul 2025 – Jan 2026</span>
                    </div>
                    <p className="card-text">
                      I evaluated 20+ startups on valuation, peer benchmarking and investment
                      research, focusing on unit economics and market positioning.
                    </p>
                  </article>

                  <article className="card">
                    <div className="entry-head">
                      <h3 className="card-title">Savvy Merit — Finance Research Analyst</h3>
                      <span className="meta-date">Jul – Aug 2025</span>
                    </div>
                    <p className="card-text">
                      I analysed 25+ SMEs on business performance, financial health and sector
                      dynamics to support investment and commercial research.
                    </p>
                  </article>
                </div>

                <article className="card trading-card">
                  <h3 className="card-title">Personal &amp; Proprietary Trading</h3>
                  <p className="card-text">
                    Alongside fundamental research, I trade personal and proprietary accounts. I
                    focus on longer-horizon positions rather than relying only on scalping. For
                    equity indices, I combine macro context with investor positioning, and I keep
                    separate frameworks for gold and cryptocurrency based on how each market behaves.
                  </p>
                </article>
              </div>
            </Reveal>
          </div>
        </section>

        {/* TECHNOLOGY AND AI */}
        <section id="technology" className="section" aria-labelledby="tech-heading">
          <div className="container">
            <Reveal>
              <div className="section-header section-header-row">
                <div>
                  <h2 id="tech-heading" className="section-title">
                    Technology &amp; AI
                  </h2>
                  <p className="section-lead">
                    Python and Gemini AI equity research automation for 200+ page filings.
                  </p>
                </div>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Github size={16} aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>

              <div className="card tech-pipeline-card">
                <h3 className="card-subtitle">Four-module workflow</h3>
                <ol className="pipeline-flow" aria-label="Equity research automation pipeline">
                  {PIPELINE_STEPS.map((node) => (
                    <li key={node.step} className="pipeline-node">
                      <span className="pipeline-step">{node.step}</span>
                      <strong className="pipeline-label">{node.label}</strong>
                      <span className="pipeline-detail">{node.detail}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="tech-details-grid">
                <article className="card">
                  <h3 className="card-title">Problem &amp; pipeline</h3>
                  <p className="card-text">
                    Reading 200+ page annual reports manually creates a bottleneck before real
                    valuation starts. I built a four-module Python and Gemini workflow to extract
                    and structure key disclosures while keeping final analytical judgement with a
                    person.
                  </p>
                </article>

                <article className="card">
                  <h3 className="card-title">Results &amp; limitations</h3>
                  <p className="card-text">
                    In my own testing, the workflow cut initial research prep time by over 80%. All
                    outputs still need manual checking against primary financial tables and
                    footnotes. I will publish a code walkthrough once the repository is ready.
                  </p>
                </article>
              </div>

              <div className="screenshot-placeholder" aria-label="Project screenshot placeholder">
                <span className="placeholder-badge">[ADD SCREENSHOT]</span>
                <p className="placeholder-caption">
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
              <div className="section-header">
                <h2 id="research-heading" className="section-title">
                  Research
                </h2>
                <p className="section-lead">
                  Synthesis of Nanoparticles for Biosensing Applications — pristine NiO and Ag-doped
                  NiO.
                </p>
              </div>

              <div className="two-col-grid">
                <article className="card">
                  <h3 className="card-title">Completed</h3>
                  <ul className="plain-list">
                    <li>
                      Completed wet-chemical and sol-gel synthesis routes for pristine NiO and
                      Ag-doped NiO nanoparticles.
                    </li>
                    <li>Designed the experimental synthesis protocol and literature review.</li>
                  </ul>
                </article>

                <article className="card">
                  <h3 className="card-title">In progress &amp; scope</h3>
                  <ul className="plain-list">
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
              <div className="section-header">
                <h2 id="initiatives-heading" className="section-title">
                  Initiatives
                </h2>
              </div>

              <div className="two-col-grid">
                <article className="card">
                  <h3 className="card-title">Kings Legion</h3>
                  <p className="card-text">
                    I built and led a 10-person team for gaming, esports and content initiatives,
                    managing team coordination, events and community operations.
                  </p>
                </article>

                <article className="card">
                  <h3 className="card-title">YouTube &amp; Blog</h3>
                  <p className="card-text">
                    I publish videos on YouTube and write notes on my blog to sharpen ideas in
                    public.
                  </p>
                  <div className="inline-links">
                    <a
                      href={SOCIAL_LINKS.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-link"
                    >
                      <span>YouTube</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                    <a
                      href={SOCIAL_LINKS.blog}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-link"
                    >
                      <span>Blog</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </div>

              <div className="card initiative-note-card">
                <p className="card-text">
                  <strong>OTG adapter exploration (2024):</strong> I explored supplier sourcing and
                  local market demand in Delhi for wired-earphone gaming adapters as a pre-launch
                  product exploration, with no commercial launch or sales figures.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section" aria-labelledby="about-heading">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <h2 id="about-heading" className="section-title">
                  About
                </h2>
              </div>

              <div className="card about-card">
                <p className="about-paragraph">
                  Studying physics trained me to test assumptions from first principles. I carry
                  that habit into equity research, Python tools for financial analysis and materials
                  synthesis in the lab—read the primary data carefully, check edge cases and build
                  things that hold up under scrutiny.
                </p>

                <dl className="about-facts">
                  <div className="about-fact-row">
                    <dt>Education</dt>
                    <dd>
                      B.Sc. Physical Science (Hons.) in Physics and Mathematics, Hindu College,
                      University of Delhi (2022–2026); pursuing an M.Sc. in Physics and an M.A. in
                      Economics. Class X (91.4%), Class XII (86%), JEE qualified, CUET-UG top 1
                      percentile.
                    </dd>
                  </div>
                  <div className="about-fact-row">
                    <dt>Interests</dt>
                    <dd>Esports, football and cricket.</dd>
                  </div>
                  <div className="about-fact-row">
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
              <div className="section-header">
                <h2 id="skills-heading" className="section-title">
                  Skills
                </h2>
              </div>

              <div className="skills-grid">
                {SKILL_GROUPS.map((group) => (
                  <article key={group.heading} className="card">
                    <h3 className="card-title">{group.heading}</h3>
                    <ul className="skill-items">
                      {group.items.map((item) => (
                        <li key={item.name} className="skill-item">
                          <span className="skill-name">{item.name}</span>
                          <span className="skill-tag">{item.tag}</span>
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
              <div className="card contact-card">
                <h2 id="contact-heading" className="section-title">
                  Contact
                </h2>
                <p className="card-text">
                  Reach out for equity research, quantitative/AI tooling or research roles and
                  collaborations.
                </p>
                <p className="contact-email-wrap">
                  <a href={`mailto:${CONTACT_EMAIL}`} className="contact-email">
                    <Mail size={17} aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </p>
                <div className="contact-actions">
                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <FileText size={16} aria-hidden="true" />
                    <span>Resume (PDF)</span>
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <Linkedin size={16} aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <Github size={16} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <Youtube size={16} aria-hidden="true" />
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
          <p className="footer-copy">© 2026 Aryan Arun Tumsare</p>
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
