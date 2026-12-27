import en from './en.json';

/** Shape of a locale file. Every language must provide the same keys as en.json. */
export type LocaleText = typeof en;

const locales = { en } satisfies Record<string, LocaleText>;

export type Language = keyof typeof locales;

export const defaultLanguage: Language = 'en';

export function getText(language: Language = defaultLanguage): LocaleText {
  return locales[language];
}
