import { useState } from "react";
import { moreProjects, projects, type Project } from "../data";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

export function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" aria-label="Selected projects">
      <h3 className="section-title">Projects</h3>
      <ul className="cards">
        {projects.map((p) => (
          <ProjectCard key={p.name} project={p} onOpen={setSelected} />
        ))}
      </ul>
      <div className="more">
        <p>Also contributed to</p>
        <ul>
          {moreProjects.map((p) => (
            <li key={p.name}>
              <a href={p.url} target="_blank" rel="noreferrer">
                {p.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
