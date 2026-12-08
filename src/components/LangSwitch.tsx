import { useLang } from "../i18n/context";
import { LANGS } from "../i18n/lang";
import { messages } from "../i18n/messages";

export function LangSwitch() {
  const { lang, setLang, t } = useLang();
  return (
    <div className="lang-switch" role="group" aria-label={t(messages.langLabel)}>
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          className={code === lang ? "active" : undefined}
          aria-pressed={code === lang}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
