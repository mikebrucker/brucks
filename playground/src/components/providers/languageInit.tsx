"use client";

import { useEffect } from "react";
import { useLocation } from "react-router";
import { isLocale } from "@/i18n/config";
import { useLanguageStore } from "@/stores/useLanguageStore";

export function LanguageInit() {
  const { language, setLanguage } = useLanguageStore();
  const pathnameLanguage = useLocation().pathname.split("/").filter(Boolean)[0];

  useEffect(() => {
    if (isLocale(pathnameLanguage)) {
      setLanguage(pathnameLanguage);
    }
  }, [pathnameLanguage, setLanguage]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    useLanguageStore.setState({ ready: true });
  }, []);

  return null;
}
