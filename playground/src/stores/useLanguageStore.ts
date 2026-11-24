import { type Language, preferredLocale, validateLocale } from "@/i18n/config";
import { i18n } from "@/i18n/i18n";
import { createHmrStore } from "@/stores/createHmrStore";

type LanguageState = {
  language: Language;
  ready: boolean;
  setLanguage: (lang: Language) => void;
};

const setLang = (setLang?: string): Language =>
  setLang ? validateLocale(setLang) : preferredLocale();

export const useLanguageStore = createHmrStore<LanguageState>(
  "language",
  ["language", "ready"],
  (set) => ({
    language: setLang(),
    ready: false,
    setLanguage: (lang) => {
      const language = setLang(lang);
      i18n.changeLanguage(language);
      set({ language });
    },
  }),
);
