import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "@/app";
import { AppGate } from "@/components/providers/appGate";
import { BrucksLabels } from "@/components/providers/brucksLabels";
import I18nProvider from "@/components/providers/i18n-provider";
import { LanguageInit } from "@/components/providers/languageInit";
import { StyleInit } from "@/components/providers/styleInit";
import { isLocale, preferredLocale } from "@/i18n/config";
import "@/index.css";

/**
 * The apps' locale redirect and `[lang]` check: a path without a locale gets the reader's own, and
 * anything after the page goes, trailing slash included. App's catch-all route handles unknown pages.
 */
function canonicalPath(pathname: string) {
  const segments = pathname.split("/").filter(Boolean);
  if (!isLocale(segments[0])) segments.unshift(preferredLocale());
  return `/${segments.slice(0, 2).join("/")}`;
}

const { pathname, search, hash } = window.location;
const canonical = canonicalPath(pathname);
if (canonical !== pathname) window.history.replaceState(null, "", `${canonical}${search}${hash}`);

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(
    <StrictMode>
      <BrowserRouter>
        <LanguageInit />
        <StyleInit />
        <I18nProvider>
          <BrucksLabels>
            <AppGate>
              <App />
            </AppGate>
          </BrucksLabels>
        </I18nProvider>
      </BrowserRouter>
    </StrictMode>,
  );
}
