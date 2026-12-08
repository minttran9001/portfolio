import { experience, profile, type Experience } from "../data";
import { ArrowIcon } from "./icons";
import { Tags } from "./Tags";

function ExperienceCard({ job }: { job: Experience }) {
  const title = `${job.role} · ${job.company}`;
  return (
    <li className="card">
      <p className="card-meta">{job.period}</p>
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
        <p>{job.summary}</p>
        <ul className="highlights">
          {job.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <Tags items={job.tech} />
      </div>
    </li>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" aria-label="Work experience">
      <h3 className="section-title">Experience</h3>
      <ol className="cards">
        {experience.map((job) => (
          <ExperienceCard key={job.company} job={job} />
        ))}
      </ol>
      <a className="resume-link" href={profile.resume} target="_blank" rel="noreferrer">
        View full résumé
        <ArrowIcon />
      </a>
      <p className="education">
        <span className="card-meta">2017 — 2022</span>
        <span>
          Information Systems · <strong>University of Information Technology</strong>, Ho Chi Minh City
        </span>
      </p>
    </section>
  );
}
