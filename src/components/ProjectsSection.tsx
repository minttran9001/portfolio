import { useState } from "react";
import { moreProjects, projects, type Project } from "../data";
import { useLang } from "../i18n/context";
import { messages } from "../i18n/messages";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

export function ProjectsSection() {
  const { t } = useLang();
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" aria-label={t(messages.sections.projects)}>
      <h3 className="section-title">{t(messages.sections.projects)}</h3>
      <ul className="cards">
        {projects.map((p) => (
          <ProjectCard key={p.name} project={p} onOpen={setSelected} />
        ))}
      </ul>
      <div className="more">
        <p>{t(messages.alsoContributed)}</p>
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
