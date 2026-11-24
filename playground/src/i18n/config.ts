export const Languages = {
  en: "en",
  de: "de",
} as const;

export type Language = keyof typeof Languages;
export const defaultLocale = Languages.en;
export const locales = [Languages.en, Languages.de] as const;
export const isLocale = (lang: string): lang is Language => locales.includes(lang as Language);

/** The first of the browser's languages we speak, else `defaultLocale`. */
export const preferredLocale = (): Language => {
  if (typeof navigator === "undefined") return defaultLocale;
  const requested = navigator.languages?.length ? navigator.languages : [navigator.language];
  return requested.map((tag) => tag.split("-")[0]).find(isLocale) ?? defaultLocale;
};

/** A locale we speak: `lang` when it is one of ours, else the reader's own. */
export const validateLocale = (lang: string): Language =>
  isLocale(lang) ? lang : preferredLocale();

export const flagMap: Record<Language, string> = {
  de: "/at.svg",
  en: "/us.svg",
};
export const flagColorMap: Record<Language, { bg: string; block: string; inline: string }> = {
  de: { bg: "var(--color-red-100)", block: "var(--color-red-700)", inline: "var(--color-red-700)" },
  en: {
    bg: "var(--color-blue-100)",
    block: "var(--color-blue-900)",
    inline: "var(--color-red-700)",
  },
};

export const websiteTitle = "Brucks";
