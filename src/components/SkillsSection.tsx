import { profile, skills } from "../data";
import { Tags } from "./Tags";

export function SkillsSection() {
  return (
    <section id="skills" aria-label="Skills">
      <h3 className="section-title">Skills</h3>
      <dl className="skills">
        {skills.map((s) => (
          <div key={s.group}>
            <dt>{s.group}</dt>
            <dd>
              <Tags items={s.items} />
            </dd>
          </div>
        ))}
      </dl>
      <a className="cta" href={`mailto:${profile.email}`}>
        Get in touch
      </a>
    </section>
  );
}
