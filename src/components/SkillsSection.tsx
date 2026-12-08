import { profile, skills } from "../data";
import { useLang } from "../i18n/context";
import { messages } from "../i18n/messages";
import { Tags } from "./Tags";

export function SkillsSection() {
  const { t } = useLang();
  return (
    <section id="skills" aria-label={t(messages.sections.skills)}>
      <h3 className="section-title">{t(messages.sections.skills)}</h3>
      <dl className="skills">
        {skills.map((s) => (
          <div key={s.group.en}>
            <dt>{t(s.group)}</dt>
            <dd>
              <Tags items={s.items} />
            </dd>
          </div>
        ))}
      </dl>
      <a className="cta" href={`mailto:${profile.email}`}>
        {t(messages.getInTouch)}
      </a>
    </section>
  );
}
