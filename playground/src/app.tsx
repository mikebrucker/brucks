"use client";

import { Menu01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { AppLayout, Footer, Header, useDisclosure } from "brucks/blucks";
import { Button, closeTopmost } from "brucks/ui";
import { useEffect, useLayoutEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link, Navigate, Route, Routes, useLocation } from "react-router";
import { Menu } from "@/components/modules/menu";
import { DemoPage } from "@/components/modules/playground/demoPage";
import { PlaygroundPage } from "@/components/modules/playground/playgroundPage";
import { demos } from "@/components/modules/playground/registry";
import { SettingsPage } from "@/components/modules/settings/settingsPage";
import { Sidebar } from "@/components/modules/sidebar";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { websiteTitle } from "@/i18n/config";
import { useLanguageStore } from "@/stores/useLanguageStore";
import { useStyleStore } from "@/stores/useStyleStore";

const isEditable = (target: EventTarget | null) =>
  target instanceof HTMLInputElement ||
  target instanceof HTMLTextAreaElement ||
  (target instanceof HTMLElement && target.isContentEditable);

/** bruck's AppLayout on brucks's: the menu beside it, the routes in `main`. */
function App() {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const menuSide = useStyleStore((state) => state.menuSide);
  const menu = useDisclosure();
  const wide = useMediaQuery("(min-width: 64rem)");
  // The path after the locale: "" on the playground, else "settings" or a demo id.
  const page = useLocation().pathname.split("/")[2] ?? "";
  const demo = demos.find((entry) => entry.id === page);
  const settingsTitle = t(($) => $.settings.title);
  const playgroundTitle = t(($) => $.playground.title);
  const pageTitle = page === "settings" ? settingsTitle : (demo?.name ?? playgroundTitle);

  useEffect(() => {
    if (wide) menu.close();
  }, [wide, menu.close]);

  useEffect(() => {
    document.title = `${pageTitle} > ${websiteTitle}`;
  }, [pageTitle]);

  // A new page starts at the top, a language switch keeps the scroll position.
  const scrolledPage = useRef(page);
  useLayoutEffect(() => {
    if (scrolledPage.current === page) return;
    scrolledPage.current = page;
    document.getElementById("main")?.scrollTo({ top: 0 });
  }, [page]);

  useEffect(() => {
    // Stands in for grammatik's Android back button. A key, not a button: an open overlay makes the page inert.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Backspace" || isEditable(event.target)) return;
      event.preventDefault();
      closeTopmost();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <Menu open={menu.isOpen} onClose={menu.close} page={page} useTheme />
      <AppLayout
        header={
          <Header
            sticky
            title={<Link to={`/${language}`}>{websiteTitle}</Link>}
            titleClassName="font-metal-mania"
            primaryActionButton={
              wide ? null : (
                <Button
                  variant="keyboard"
                  size="icon"
                  onClick={menu.open}
                  aria-label={t(($) => $.ariaLabels.menu)}
                >
                  <HugeiconsIcon icon={Menu01Icon} className="size-6 text-theme-500" />
                </Button>
              )
            }
            actionSide={menuSide}
          />
        }
        footer={
          <Footer sticky className="font-metal-mania">
            {websiteTitle}
          </Footer>
        }
        sidebar={wide ? <Sidebar page={page} /> : null}
        sidebarSide={menuSide}
        contentClassName="px-2 sm:px-4"
      >
        {/* Keyed by page, so a new page mounts fresh. */}
        <Routes key={page}>
          <Route path=":lang">
            <Route index element={<PlaygroundPage />} />
            <Route path="settings" element={<SettingsPage />} />
            {demos.map((entry) => (
              <Route key={entry.id} path={entry.id} element={<DemoPage demo={entry} />} />
            ))}
            <Route path="*" element={<Navigate to={`/${language}`} replace />} />
          </Route>
        </Routes>
      </AppLayout>
    </>
  );
}

export { App };
