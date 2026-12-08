import { profile } from "../data";
import { SECTIONS } from "../sections";
import { ArrowIcon, GithubIcon, MailIcon } from "./icons";

export function Header({ active }: { active: string }) {
  return (
    <header className="intro">
      <div>
        <p className="eyebrow">Hi, my name is</p>
        <h1>
          <a href="/">{profile.name}</a>
        </h1>
        <h2>{profile.title}</h2>
        <p className="tagline">{profile.tagline}</p>
        <a className="resume-btn" href={profile.resume} target="_blank" rel="noreferrer">
          Download CV
          <ArrowIcon />
        </a>

        <nav className="nav" aria-label="In-page navigation">
          <ul>
            {SECTIONS.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className={active === id ? "active" : undefined}>
                  <span className="nav-line" />
                  <span className="nav-text">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <ul className="socials" aria-label="Social links">
        <li>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon />
          </a>
        </li>
        <li>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <MailIcon />
          </a>
        </li>
        <li className="location">{profile.location}</li>
      </ul>
    </header>
  );
}
