import { test as base } from '@playwright/test';
import { defaultLanguage, getText, type Language, type LocaleText } from '../locales';

export type LocaleOptions = {
  /** Site language. Override per project in the config or with test.use(). */
  language: Language;
};

type LocaleFixtures = {
  text: LocaleText;
};

export const test = base.extend<LocaleOptions & LocaleFixtures>({
  language: [defaultLanguage, { option: true }],

  text: async ({ language }, use) => {
    await use(getText(language));
  },
});
