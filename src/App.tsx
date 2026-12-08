import { useEffect, useRef, useState } from "react";
import { experience, moreProjects, profile, projects, skills } from "./data";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
] as const;

function useActiveSection() {
  const [active, setActive] = useState<string>(SECTIONS[0].id);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

function useSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      ref.current?.style.setProperty("--x", `${e.clientX}px`);
      ref.current?.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return ref;
}

const ArrowIcon = () => (
  <svg className="arrow" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z"
      clipRule="evenodd"
    />
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export default function App() {
  const active = useActiveSection();
  const spotlight = useSpotlight();

  return (
    <div className="page" ref={spotlight}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="layout">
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

        <main id="content">
          <section id="about" aria-label="About me">
            <h3 className="section-title">About</h3>
            <p>
              I'm a software engineer with <strong>6+ years</strong> of experience building web applications for
              clients across Europe, the UK, Australia and Singapore. My sweet spot is the frontend —{" "}
              <strong>React, Next.js and TypeScript</strong> — but I'm just as comfortable designing APIs with Node.js,
              wiring up payments, or shipping containers to AWS.
            </p>
            <p>
              Over the years I've delivered <strong>10+ marketplace platforms</strong>, built real-time collaboration
              tools, and tuned Core Web Vitals on a high-traffic real estate platform. I care about maintainable
              architecture — microservices, domain-driven design, and component systems that teams actually enjoy
              using.
            </p>
            <p>
              I lean on AI-assisted tools like Cursor and Claude Code to move faster, while reviewing every generated
              line before it ships. Away from the keyboard you'll find me watching football or gaming.
            </p>
          </section>

          <section id="experience" aria-label="Work experience">
            <h3 className="section-title">Experience</h3>
            <ol className="cards">
              {experience.map((job) => (
                <li key={job.company} className="card">
                  <p className="card-meta">{job.period}</p>
                  <div>
                    <h4>
                      {job.url ? (
                        <a href={job.url} target="_blank" rel="noreferrer" className="card-link">
                          {job.role} · {job.company}
                          <ArrowIcon />
                        </a>
                      ) : (
                        <span>
                          {job.role} · {job.company}
                        </span>
                      )}
                    </h4>
                    <p>{job.summary}</p>
                    <ul className="highlights">
                      {job.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <ul className="tags">
                      {job.tech.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </li>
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

          <section id="projects" aria-label="Selected projects">
            <h3 className="section-title">Projects</h3>
            <ul className="cards">
              {projects.map((p) => (
                <li key={p.name} className="card project">
                  <div className="thumb" aria-hidden="true">
                    <img src={p.images[0]} alt="" loading="lazy" decoding="async" />
                    <img src={p.images[1]} alt="" loading="lazy" decoding="async" />
                  </div>
                  <div>
                    <h4>
                      <a href={p.url} target="_blank" rel="noreferrer" className="card-link">
                        {p.name}
                        <ArrowIcon />
                      </a>
                    </h4>
                    <p className="card-meta mono">{new URL(p.url).hostname.replace(/^www\./, "")}</p>
                    <p>{p.description}</p>
                    <ul className="tags">
                      {p.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </li>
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
          </section>

          <section id="skills" aria-label="Skills">
            <h3 className="section-title">Skills</h3>
            <dl className="skills">
              {skills.map((s) => (
                <div key={s.group}>
                  <dt>{s.group}</dt>
                  <dd>
                    <ul className="tags">
                      {s.items.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
            <a className="cta" href={`mailto:${profile.email}`}>
              Get in touch
            </a>
          </section>

          <footer>
            <p>
              Designed &amp; built by {profile.name} with React and Vite. Layout inspired by{" "}
              <a href="https://brittanychiang.com" target="_blank" rel="noreferrer">
                Brittany Chiang
              </a>
              .
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
