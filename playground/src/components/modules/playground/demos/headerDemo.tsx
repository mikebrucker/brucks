"use client";

import { ArrowLeftBigIcon, Menu01Icon, Settings01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Header } from "brucks/blucks";
import { type Side, Sides } from "brucks/style";
import { Button } from "brucks/ui";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassNames } from "@/components/modules/playground/demoClassName";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { DemoText } from "@/components/modules/playground/demoText";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";
import { useLanguageStore } from "@/stores/useLanguageStore";

function HeaderDemo() {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const [title, setTitle] = useDemoState(t(($) => $.playground.demos.header.title));
  const [heading, setHeading] = useState(false);
  const [leading, setLeading] = useState(false);
  const [nav, setNav] = useState(false);
  const [action, setAction] = useState(true);
  const [actionSide, setActionSide] = useState<Side>(Sides.right);
  const [titleClassName, setTitleClassName] = useState("");
  const [className, setClassName] = useState("");
  const [actions, setActions] = useState(0);

  const backLabel = t(($) => $.playground.demos.header.back);
  const navLabel = t(($) => $.playground.demos.header.nav);
  const settingsLabel = t(($) => $.ariaLabels.open_settings_page);
  const menuLabel = t(($) => $.ariaLabels.menu);
  const iconClassName = "size-6 text-theme-500";

  const leadingCode = jsx(
    "Button",
    { asChild: true, variant: "keyboard", size: "icon", "aria-label": backLabel },
    jsx(
      "Link",
      { to: `/${language}` },
      jsx("HugeiconsIcon", { icon: expr("ArrowLeftBigIcon"), className: iconClassName }),
    ),
  );
  const navCode = jsx(
    "nav",
    { "aria-label": navLabel },
    jsx(
      "Button",
      { asChild: true, variant: "keyboard", size: "icon" },
      jsx(
        "Link",
        { to: `/${language}/settings`, "aria-label": settingsLabel },
        jsx("HugeiconsIcon", { icon: expr("Settings01Icon"), className: iconClassName }),
      ),
    ),
  );
  const actionCode = jsx(
    "Button",
    { variant: "keyboard", size: "icon", onClick: expr("openMenu"), "aria-label": menuLabel },
    jsx("HugeiconsIcon", { icon: expr("Menu01Icon"), className: iconClassName }),
  );
  const code = printJsx(
    jsx(
      "Header",
      omitDefaults(
        {
          title,
          heading,
          leading: leading ? leadingCode : undefined,
          primaryActionButton: action ? actionCode : undefined,
          actionSide,
          titleClassName,
          className,
        },
        { heading: false, actionSide: Sides.right },
      ),
      nav ? navCode : null,
    ),
  );

  return (
    <DemoCard
      name="Header"
      description={t(($) => $.playground.demos.header.description)}
      code={code}
      controls={
        <>
          <DemoText label="title" value={title} onChange={setTitle} stacked />
          <DemoSwitch
            label="heading"
            hint={t(($) => $.playground.demos.header.heading_hint)}
            checked={heading}
            onCheckedChange={setHeading}
          />
          <DemoSwitch
            label="leading"
            hint={t(($) => $.playground.demos.header.leading_hint)}
            checked={leading}
            onCheckedChange={setLeading}
          />
          <DemoSwitch
            label="children"
            hint={t(($) => $.playground.demos.header.nav_hint)}
            checked={nav}
            onCheckedChange={setNav}
          />
          <DemoSwitch label="primaryActionButton" checked={action} onCheckedChange={setAction} />
          <DemoSelect
            label="actionSide"
            options={Sides}
            value={actionSide}
            onChange={setActionSide}
          />
          <DemoClassNames
            items={[
              { label: "titleClassName", value: titleClassName, onChange: setTitleClassName },
              { label: "className", value: className, onChange: setClassName },
            ]}
          />
        </>
      }
    >
      <div className="flex w-full flex-col gap-3">
        <Header
          title={title}
          heading={heading}
          titleClassName={titleClassName}
          className={className}
          leading={
            leading ? (
              <Button asChild variant="keyboard" size="icon" aria-label={backLabel}>
                <Link to={`/${language}`}>
                  <HugeiconsIcon icon={ArrowLeftBigIcon} className={iconClassName} />
                </Link>
              </Button>
            ) : null
          }
          primaryActionButton={
            action ? (
              <Button
                variant="keyboard"
                size="icon"
                onClick={() => setActions((count) => count + 1)}
                aria-label={menuLabel}
              >
                <HugeiconsIcon icon={Menu01Icon} className={iconClassName} />
              </Button>
            ) : null
          }
          actionSide={actionSide}
        >
          {nav ? (
            <nav aria-label={navLabel}>
              <Button asChild variant="keyboard" size="icon">
                <Link to={`/${language}/settings`} aria-label={settingsLabel}>
                  <HugeiconsIcon icon={Settings01Icon} className={iconClassName} />
                </Link>
              </Button>
            </nav>
          ) : null}
        </Header>
        <output className="font-mono text-sm text-muted-foreground">{`onClick ×${actions}`}</output>
      </div>
    </DemoCard>
  );
}

export { HeaderDemo };
