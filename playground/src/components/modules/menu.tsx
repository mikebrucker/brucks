"use client";

import { Close, Moon02Icon, Settings01Icon, Sun02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn, navSelected, Sides, Themes } from "brucks/style";
import { Accordion, AccordionGroup, Button, Drawer, Separator } from "brucks/ui";
import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { Flag } from "@/components/modules/flag";
import { demoGroups } from "@/components/modules/playground/registry";
import { useChangeLanguageUrl } from "@/hooks/useChangeLanguageUrl";
import { locales } from "@/i18n/config";
import { useLanguageStore } from "@/stores/useLanguageStore";
import { useStyleStore } from "@/stores/useStyleStore";

interface MenuProps {
  open: boolean;
  onClose: () => void;
  /** The path after the locale: "" on the playground, else "settings" or a demo id. */
  page: string;
  useTheme?: boolean;
}

interface MenuContentProps {
  page: string;
  stickySettings?: boolean;
  onNavigate?: () => void;
}

function MenuContent({ page, stickySettings = true, onNavigate }: MenuContentProps) {
  const { t } = useTranslation();
  const isSettings = page === "settings";
  const { language, setLanguage } = useLanguageStore();
  const changeLanguageUrl = useChangeLanguageUrl();
  const { resolvedTheme, toggleTheme } = useStyleStore();

  return (
    <nav
      aria-label={t(($) => $.playground.nav.title)}
      className="flex flex-col grow min-h-0 overflow-y-auto px-2.5 sm:px-3 gap-0.5"
    >
      <div className={cn("flex flex-col", stickySettings ? "grow min-h-0 overflow-y-auto" : null)}>
        <AccordionGroup defaultOpen sticky={false} size="lg" headingLevel={2} className="gap-2">
          {demoGroups.map((group) => (
            <Accordion
              key={group.id}
              title={t(($) => $.playground.nav.groups[group.id])}
              titleClassName="font-bold text-theme-900"
              contentClassName="gap-0.5"
            >
              {group.demos.map((demo) => {
                const isCurrent = demo.id === page;
                return (
                  <Fragment key={demo.id}>
                    <Separator />
                    <Button
                      asChild
                      variant="ghost"
                      className={cn("justify-start", isCurrent ? navSelected : null)}
                      onClick={onNavigate}
                      aria-current={isCurrent ? "page" : undefined}
                    >
                      <Link to={`/${language}/${demo.id}`}>{demo.name}</Link>
                    </Button>
                  </Fragment>
                );
              })}
            </Accordion>
          ))}
        </AccordionGroup>
      </div>
      <div className="mt-auto py-3 gap-0.5 flex flex-wrap-reverse justify-end">
        <Button
          asChild
          variant="keyboard"
          size="icon"
          className={cn("h-13 w-13", isSettings ? navSelected : null)}
          onClick={onNavigate}
          aria-label={t(($) => $.ariaLabels.open_settings_page)}
          aria-current={isSettings ? "page" : undefined}
        >
          <Link to={`/${language}/settings`}>
            <HugeiconsIcon
              icon={Settings01Icon}
              className={cn("size-6", isSettings ? null : "text-theme-500")}
            />
          </Link>
        </Button>
        <Button
          variant="keyboard"
          size="icon"
          onClick={toggleTheme}
          className={cn(
            "h-13 w-13 hc:border-(--keycap-edge)",
            resolvedTheme === Themes.light
              ? "bg-amber-200 border-yellow-200"
              : "bg-indigo-800 border-indigo-900",
          )}
          aria-label={
            resolvedTheme === Themes.light
              ? t(($) => $.ariaLabels.switch_to_dark_mode)
              : t(($) => $.ariaLabels.switch_to_light_mode)
          }
        >
          <HugeiconsIcon
            icon={resolvedTheme === Themes.dark ? Moon02Icon : Sun02Icon}
            className="size-6"
          />
        </Button>
        {locales.map((locale) => (
          <Button
            key={locale}
            variant="keyboard"
            className={cn(
              "h-13 w-16 p-1.25 overflow-hidden",
              locale === language ? navSelected : null,
            )}
            aria-label={t(($) => $.ariaLabels.language, {
              language: t(($) => $.language[locale]),
            })}
            aria-pressed={locale === language}
            onClick={() => {
              setLanguage(locale);
              changeLanguageUrl(locale);
            }}
          >
            <Flag language={locale} className="h-6 w-auto" />
          </Button>
        ))}
      </div>
    </nav>
  );
}

/** bruck's menu: the demos are the links. */
function Menu({ open, onClose, page, useTheme }: MenuProps) {
  const { t } = useTranslation();
  const menuSide = useStyleStore((state) => state.menuSide);

  return (
    <Drawer
      classNames={cn(
        "flex flex-col",
        menuSide === Sides.right
          ? "rounded-l-primary border-l-4 border-l-theme-500 border-r-2"
          : "rounded-r-primary border-r-4 border-r-theme-500 border-l-2",
        useTheme
          ? cn(
              "from-theme-200 to-background",
              menuSide === Sides.right ? "bg-linear-to-br" : "bg-linear-to-bl",
            )
          : null,
      )}
      open={open}
      onClose={onClose}
      side={menuSide}
    >
      <div className="flex justify-end py-3 px-2.5 sm:px-3">
        <Button
          variant="keyboard"
          size="icon"
          onClick={onClose}
          aria-label={t(($) => $.ariaLabels.close_menu)}
        >
          <HugeiconsIcon icon={Close} className="size-6 text-theme-500" />
        </Button>
      </div>
      <MenuContent page={page} onNavigate={onClose} />
    </Drawer>
  );
}

export { Menu, MenuContent };
