import { education, experience, profile, type Experience } from "../data";
import { useLang } from "../i18n/context";
import { messages } from "../i18n/messages";
import { ArrowIcon } from "./icons";
import { Tags } from "./Tags";

function ExperienceCard({ job }: { job: Experience }) {
  const { t } = useLang();
  const title = `${t(job.role)} · ${job.company}`;
  return (
    <li className="card">
      <p className="card-meta">{t(job.period)}</p>
      <div>
        <h4>
          {job.url ? (
            <a href={job.url} target="_blank" rel="noreferrer" className="card-link">
              {title}
              <ArrowIcon />
            </a>
          ) : (
            <span>{title}</span>
          )}
        </h4>
        <p>{t(job.summary)}</p>
        <ul className="highlights">
          {t(job.highlights).map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <Tags items={job.tech} />
      </div>
    </li>
  );
}

export function ExperienceSection() {
  const { t } = useLang();
  return (
    <section id="experience" aria-label={t(messages.sections.experience)}>
      <h3 className="section-title">{t(messages.sections.experience)}</h3>
      <ol className="cards">
        {experience.map((job) => (
          <ExperienceCard key={job.company} job={job} />
        ))}
      </ol>
      <a className="resume-link" href={profile.resume} target="_blank" rel="noreferrer">
        {t(messages.fullResume)}
        <ArrowIcon />
      </a>
      <p className="education">
        <span className="card-meta">{education.period}</span>
        <span className="education-body">
          <img className="education-logo" src={education.logo} alt="" width={48} height={57} />
          <span>
            {t(education.major)} · <strong>{t(education.school)}</strong>, {t(education.city)}
          </span>
        </span>
      </p>
    </section>
  );
}
