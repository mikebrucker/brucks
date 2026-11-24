"use client";

import { useLocation, useNavigate } from "react-router";
import type { Language } from "@/i18n/config";

/** The apps' hook: the same page in another language, replacing the history entry. */
export function useChangeLanguageUrl() {
  const navigate = useNavigate();
  const { pathname, search, hash } = useLocation();

  return (nextLang: Language) => {
    const segments = pathname.split("/").filter(Boolean);
    if (segments[0] === nextLang) return;
    segments[0] = nextLang;
    navigate({ pathname: `/${segments.join("/")}`, search, hash }, { replace: true });
  };
}
