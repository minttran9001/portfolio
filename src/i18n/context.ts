import { createContext, useContext } from "react";
import type { Lang, Localized } from "./lang";

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Picks the current language's value. */
  t: <T>(value: Localized<T>) => T;
};

export const LangContext = createContext<LangContextValue | null>(null);

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}
