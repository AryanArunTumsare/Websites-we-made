"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Atom, Code2, FileText, Sparkles, TrendingUp } from "lucide-react";
import { useState } from "react";
import { DisciplineId } from "./instrument/types";

const KineticSculpture = dynamic(() => import("@/components/KineticSculpture"), {
  ssr: false,
  loading: () => <div className="hero-sculpture-fallback" aria-hidden="true" />,
});

const disciplineItems: {
  id: DisciplineId;
  label: string;
  href: string;
  Icon: typeof Atom;
}[] = [
  { id: "physics", label: "Physics & Research", href: "#research", Icon: Atom },
  { id: "finance", label: "Finance & Markets", href: "#finance", Icon: TrendingUp },
  { id: "technology", label: "Technology & AI", href: "#technology", Icon: Code2 },
  { id: "ai", label: "Skills & Capabilities", href: "#skills", Icon: Sparkles },
];

export default function Hero() {
  const [discipline, setDiscipline] = useState<DisciplineId>("physics");

  return (
    <section className="hero" id="top" data-surface="dark" data-discipline={discipline}>
      <div className="hero-frame">
        {/* Layer 0: Original sculptural 3D kinetic ribbon environment */}
        <KineticSculpture discipline={discipline} />

        {/* Layer 1 & 2: Highcrest Aryan wordmark with centred avatar overlapping the central y */}
        <div className="hero-composition">
          <div className="hero-wordmark" aria-hidden="true">
            <span>Aryan</span>
          </div>

          <div className="hero-avatar-stage">
            <div className="hero-avatar-parallax">
              <div className="hero-avatar-float">
                <Image
                  src="/images/aryan-avatar.png"
                  alt="Illustration of Aryan Arun Tumsare"
                  width={864}
                  height={1152}
                  priority
                  unoptimized
                  className="hero-avatar-img"
                />
              </div>
            </div>
            <div className="hero-avatar-ground" aria-hidden="true" />
          </div>
        </div>

        {/* Layer 3: Balanced Lower Editorial Anchor */}
        <div className="hero-bottom">
          <div className="hero-editorial">
            <p className="eyebrow">ARYAN ARUN TUMSARE</p>
            <h1>Curious by nature. Driven to build.</h1>
            <p className="hero-subtitle">
              Exploring how physics, financial markets, software and AI connect—turning
              first-principles inquiry into measurable work.
            </p>
            <div className="hero-actions">
              <a href="#journey" className="button-gold-pill">
                Explore journey <ArrowDown size={15} />
              </a>
              <a href="#about" className="button-outline-dark-pill">
                About <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="hero-side-panel">
            <div className="hero-academic-block">
              <span className="mono-label">ACADEMIC FOUNDATION</span>
              <p className="hero-academic-title">
                B.Sc. Physical Science (Hons.), Hindu College, University of Delhi
              </p>
              <p className="hero-academic-meta">
                2022–2026 · Pursuing M.Sc. Physics &amp; M.A. Economics
              </p>
            </div>

            <nav className="hero-discipline-index" aria-label="Areas of work">
              {disciplineItems.map(({ id, label, href, Icon }) => {
                const isActive = discipline === id;
                return (
                  <a
                    key={id}
                    href={href}
                    onClick={() => setDiscipline(id)}
                    onMouseEnter={() => setDiscipline(id)}
                    className={
                      isActive ? "hero-discipline-link is-active" : "hero-discipline-link"
                    }
                  >
                    <Icon size={14} strokeWidth={1.65} aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                );
              })}
            </nav>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-resume-bar"
              aria-label="Open Resume PDF"
            >
              <span className="hero-resume-label">
                <FileText size={14} strokeWidth={1.7} aria-hidden="true" />
                <span>Resume / Curriculum Vitae (PDF)</span>
              </span>
              <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
