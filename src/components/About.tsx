import { about } from "../data";
import { useLang } from "../i18n/context";
import { messages } from "../i18n/messages";
import { RichText } from "./RichText";

export function About() {
  const { t } = useLang();
  return (
    <section id="about" aria-label={t(messages.sections.about)}>
      <h3 className="section-title">{t(messages.sections.about)}</h3>
      {t(about).map((paragraph) => (
        <p key={paragraph}>
          <RichText text={paragraph} />
        </p>
      ))}
    </section>
  );
}
