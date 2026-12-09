"use client";

import { ArrowUpRight } from "lucide-react";

type Project = {
  number: string; type: string; title: string; description: string;
  tags: string[]; status: string;
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <span className="project-number">{project.number}</span>
      <div className="project-main">
        <p className="eyebrow">{project.type}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </div>
      <div className="project-side">
        <span className="project-status">{project.status}</span>
        <span className="project-arrow"><ArrowUpRight size={20} /></span>
      </div>
    </article>
  );
}
