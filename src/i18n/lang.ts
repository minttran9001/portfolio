export const LANGS = ["en", "vi"] as const;
export type Lang = (typeof LANGS)[number];

/** A value written in every supported language. A missing translation is a type error. */
export type Localized<T> = Record<Lang, T>;

export const l = <T,>(en: T, vi: T): Localized<T> => ({ en, vi });
