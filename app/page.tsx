import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import HeroMotion from "@/components/HeroMotion";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

const projects = [
  {
    number: "01",
    type: "AI / FINANCIAL RESEARCH",
    title: "AI-Powered Equity Research",
    description:
      "An evolving research workflow exploring how Python and generative AI can support company analysis, financial data interpretation and investment research.",
    tags: ["Python", "Generative AI", "Finance"],
    status: "IN DEVELOPMENT",
  },
  {
    number: "02",
    type: "SCIENTIFIC RESEARCH",
    title: "Ag-Doped NiO Nanoparticles",
    description:
      "Undergraduate research on the synthesis of silver-doped nickel oxide nanoparticles for potential biosensing applications.",
    tags: ["Nanomaterials", "Physics", "Research"],
    status: "RESEARCH PROJECT",
  },
  {
    number: "03",
    type: "FINANCE / ANALYTICS",
    title: "Financial Modelling Lab",
    description:
      "A growing collection of analytical work covering valuation, financial modelling, market research and data-driven decision-making.",
    tags: ["Valuation", "Excel", "Analytics"],
    status: "BUILDING",
  },
];

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Navigation />
      <HeroMotion />
      <Hero />

      <section className="intro-section section-pad" id="about" data-surface="light">
        <div className="editorial-container">
          <Reveal>
            <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
            <div className="intro-grid">
              <h2 className="section-heading">
                Curiosity is my <span>operating system.</span>
              </h2>
              <div className="intro-copy">
                <p>
                  I’m Aryan — a multidisciplinary learner interested in how technology, intelligence
                  and capital shape the world.
                </p>
                <p>
                  My academic foundation spans physical science, with a growing focus on software
                  engineering, AI, economics and financial analysis. I enjoy moving between
                  scientific questions, analytical problems and practical products.
                </p>
                <a className="text-link" href="#projects">
                  Explore selected work <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="principles">
              {[
                ["01", "THINK DEEPLY", "Start with first principles and ask better questions."],
                ["02", "BUILD PRACTICALLY", "Turn ideas into useful, testable work."],
                ["03", "KEEP EXPLORING", "Stay curious across disciplines and technologies."],
              ].map(([n, title, desc]) => (
                <div className="principle" key={n}>
                  <span className="principle-number">{n}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="projects-section section-pad" id="projects" data-surface="dark">
        <div className="editorial-container">
          <Reveal>
            <div className="section-topline">
              <p className="eyebrow">02 / SELECTED WORK</p>
              <span className="section-note">A work in progress — more experiments coming.</span>
            </div>
            <div className="projects-heading-row">
              <h2 className="section-heading">
                Ideas into <span>evidence.</span>
              </h2>
              <span className="project-count">03 — PROJECTS</span>
            </div>
          </Reveal>
          <div className="project-list">
            {projects.map((project) => (
              <Reveal key={project.number}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="capabilities-section section-pad" id="capabilities" data-surface="light">
        <div className="editorial-container">
          <Reveal>
            <p className="eyebrow">03 / AREAS OF EXPLORATION</p>
            <h2 className="section-heading">
              Different disciplines.
              <br />
              <span>One curious mind.</span>
            </h2>
          </Reveal>
          <div className="capability-grid">
            {[
              ["A", "TECHNOLOGY & SOFTWARE", "Python · Web development · Engineering"],
              [
                "B",
                "ARTIFICIAL INTELLIGENCE",
                "Generative AI · Applied machine learning · AI products",
              ],
              ["C", "FINANCE & ECONOMICS", "Equity research · Valuation · Quantitative thinking"],
              ["D", "SCIENCE & RESEARCH", "Physics · Nanomaterials · Data interpretation"],
            ].map(([letter, title, detail]) => (
              <Reveal key={letter}>
                <div className="capability">
                  <span>{letter}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                  <ArrowUpRight size={18} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact" data-surface="dark">
        <div className="editorial-container">
          <Reveal>
            <p className="eyebrow">04 / THE NEXT CONVERSATION</p>
            <h2 className="contact-heading">
              Have an interesting
              <br />
              <span>problem to solve?</span>
            </h2>
            <p className="contact-copy">
              I’m open to opportunities, collaborations and conversations around technology, AI,
              finance and research.
            </p>
            <a className="contact-cta" href="mailto:aryantumsare2003@gmail.com">
              LET’S TALK <ArrowUpRight size={18} />
            </a>
          </Reveal>
        </div>
      </section>

      <footer className="footer" data-surface="dark">
        <div className="editorial-container footer-inner">
          <span>© {new Date().getFullYear()} ARYAN TUMSARE</span>
          <span>DESIGNED WITH CURIOSITY. BUILT TO EVOLVE.</span>
          <div className="socials">
            <a
              href="https://github.com/AryanArunTumsare"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={17} />
            </a>
            <a
              href="https://www.linkedin.com/in/aryan-arun-tumsare/"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={17} />
            </a>
            <a href="mailto:aryantumsare2003@gmail.com" aria-label="Email">
              <Mail size={17} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
