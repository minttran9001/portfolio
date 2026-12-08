import type { Project } from "../data";
import { useLang } from "../i18n/context";
import { hostname } from "../utils";
import { ArrowIcon } from "./icons";
import { Tags } from "./Tags";

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  const { t } = useLang();
  return (
    <li className="card project">
      <div className="thumb" aria-hidden="true">
        <img src={project.images[0]} alt="" loading="lazy" decoding="async" />
        <img src={project.images[1]} alt="" loading="lazy" decoding="async" />
      </div>
      <div>
        <h4>
          <button type="button" className="card-link" onClick={() => onOpen(project)} aria-haspopup="dialog">
            {project.name}
            <ArrowIcon />
          </button>
        </h4>
        <p className="card-meta mono">{hostname(project.url)}</p>
        <p>{t(project.description)}</p>
        <Tags items={t(project.tags)} />
      </div>
    </li>
  );
}
