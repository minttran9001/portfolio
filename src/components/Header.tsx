import { profile } from "../data";
import { useLang } from "../i18n/context";
import { messages } from "../i18n/messages";
import { SECTIONS } from "../sections";
import { ArrowIcon, GithubIcon, MailIcon } from "./icons";
import { LangSwitch } from "./LangSwitch";

export function Header({ active }: { active: string }) {
  const { t } = useLang();
  return (
    <header className="intro">
      <div>
        <LangSwitch />
        <p className="eyebrow">{t(messages.greeting)}</p>
        <h1>
          <a href="/">{profile.name}</a>
        </h1>
        <h2>{t(profile.title)}</h2>
        <p className="tagline">{t(profile.tagline)}</p>
        <p className="availability">
          <span className="availability-dot" aria-hidden="true" />
          {t(profile.availability)}
        </p>
        <a className="resume-btn" href={profile.resume} target="_blank" rel="noreferrer">
          {t(messages.downloadCv)}
          <ArrowIcon />
        </a>

        <nav className="nav" aria-label={t(messages.navLabel)}>
          <ul>
            {SECTIONS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className={active === id ? "active" : undefined}>
                  <span className="nav-line" />
                  <span className="nav-text">{t(messages.sections[id])}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <ul className="socials" aria-label={t(messages.socialLabel)}>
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
        <li className="location">{t(profile.location)}</li>
      </ul>
    </header>
  );
}
