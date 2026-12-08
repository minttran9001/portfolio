import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { LangContext } from "./context";
import { LANGS, type Lang, type Localized } from "./lang";
import { messages } from "./messages";

const STORAGE_KEY = "lang";

const isLang = (value: unknown): value is Lang => LANGS.some((code) => code === value);

function initialLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (isLang(stored)) return stored;
  return navigator.language.toLowerCase().startsWith("vi") ? "vi" : "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    localStorage.setItem(STORAGE_KEY, next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = messages.docTitle[lang];
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, t: <T,>(value: Localized<T>) => value[lang] }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}
