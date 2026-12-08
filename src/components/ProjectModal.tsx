import { useEffect, useRef } from "react";
import type { Project } from "../data";
import { useLang } from "../i18n/context";
import { messages } from "../i18n/messages";
import { hostname } from "../utils";
import { ArrowIcon, CloseIcon } from "./icons";
import { Tags } from "./Tags";

type Props = { project: Project | null; onClose: () => void };

export function ProjectModal({ project, onClose }: Props) {
  const { t } = useLang();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  // Lock page scroll while the modal is open.
  useEffect(() => {
    if (!project) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      onClose={onClose}
      onClick={(e) => {
        // A click on the backdrop lands on the <dialog> element itself.
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {project && (
        <article className="modal-body">
          <button type="button" className="modal-close" onClick={onClose} aria-label={t(messages.close)}>
            <CloseIcon />
          </button>

          <div className="modal-gallery">
            {project.images.map((src, i) => (
              <img key={src} src={src} alt={`${project.name} ${t(messages.screenshot)} ${i + 1}`} decoding="async" />
            ))}
          </div>

          <div className="modal-content">
            <header className="modal-header">
              <div>
                <p className="card-meta">{t(project.role)}</p>
                <h3 id="modal-title">{project.name}</h3>
              </div>
              <a className="resume-btn modal-visit" href={project.url} target="_blank" rel="noreferrer">
                {hostname(project.url)}
                <ArrowIcon />
              </a>
            </header>

            <p className="modal-desc">{t(project.description)}</p>

            <h4 className="modal-subtitle">{t(messages.workedOn)}</h4>
            <ul className="highlights">
              {t(project.contributions).map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>

            <h4 className="modal-subtitle">{t(messages.stack)}</h4>
            <Tags items={project.stack} />
          </div>
        </article>
      )}
    </dialog>
  );
}
