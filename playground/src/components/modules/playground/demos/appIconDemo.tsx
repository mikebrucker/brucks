"use client";

import { FlyingHumanIcon } from "@hugeicons/core-free-icons";
import { cn } from "brucks/style";
import { AppIcon } from "brucks/ui";
import { type ComponentProps, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import {
  expr,
  type JsxValue,
  jsx,
  omitDefaults,
  printJsx,
} from "@/components/modules/playground/jsxCode";

/**
 * A star as an inline svg data URI, for the string (mask) form of `icon`. AppIcon wraps it in
 * `url("…")`, so it may only use single quotes, and it has no `#`, which would start a fragment.
 * Exported for the Chip demo, whose icon goes through AppIcon.
 */
const maskIconUrl =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M12 2 15 9h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z'/></svg>";

/** Playground-only: `icon` takes a Hugeicons element or a mask url string. Chip reuses it. */
const AppIconIcons = {
  hugeicon: "hugeicon",
  mask: "mask",
} as const;
type AppIconIcon = keyof typeof AppIconIcons;

const appIconSources: Record<AppIconIcon, ComponentProps<typeof AppIcon>["icon"]> = {
  hugeicon: FlyingHumanIcon,
  mask: maskIconUrl,
};

const appIconCode: Record<AppIconIcon, JsxValue> = {
  hugeicon: expr("FlyingHumanIcon"),
  mask: maskIconUrl,
};

// A mask span has no size of its own, so the demo gives it one.
const builtInClassName = "size-8";

function AppIconDemo() {
  const { t } = useTranslation();
  const [icon, setIcon] = useState<AppIconIcon>(AppIconIcons.mask);
  const [useThemeColor, setUseThemeColor] = useState(false);
  const [decorative, setDecorative] = useState(true);
  const [extraClassName, setExtraClassName] = useState("");
  const className = cn(builtInClassName, extraClassName);

  const code = printJsx(
    jsx(
      "AppIcon",
      omitDefaults(
        { icon: appIconCode[icon], useThemeColor, decorative, className },
        { useThemeColor: false, decorative: true },
      ),
    ),
  );

  return (
    <DemoCard
      name="AppIcon"
      description={t(($) => $.playground.demos.app_icon.description)}
      code={code}
      controls={
        <>
          <DemoSelect label="icon" options={AppIconIcons} value={icon} onChange={setIcon} />
          <DemoSwitch
            label="useThemeColor"
            checked={useThemeColor}
            onCheckedChange={setUseThemeColor}
          />
          <DemoSwitch
            label="decorative"
            hint={t(($) => $.playground.demos.app_icon.decorative_hint)}
            checked={decorative}
            onCheckedChange={setDecorative}
          />
          <DemoClassName
            builtIn={builtInClassName}
            value={extraClassName}
            onChange={setExtraClassName}
          />
        </>
      }
    >
      <AppIcon
        icon={appIconSources[icon]}
        useThemeColor={useThemeColor}
        decorative={decorative}
        className={className}
      />
    </DemoCard>
  );
}

export { AppIconDemo, AppIconIcons, maskIconUrl };
