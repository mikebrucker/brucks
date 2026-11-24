"use client";

import { TranslateIcon } from "@hugeicons/core-free-icons";
import { chip, cn } from "brucks/style";
import { Chip } from "brucks/ui";
import { type ComponentProps, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassNames } from "@/components/modules/playground/demoClassName";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { AppIconIcons, maskIconUrl } from "@/components/modules/playground/demos/appIconDemo";
import { DemoText } from "@/components/modules/playground/demoText";
import {
  expr,
  type JsxValue,
  jsx,
  omitDefaults,
  printJsx,
} from "@/components/modules/playground/jsxCode";
import { useLanguageStore } from "@/stores/useLanguageStore";
import type { PropOptions } from "@/types/playground";

const ChipSlots: PropOptions<NonNullable<ComponentProps<typeof Chip>["slot"]>> = {
  start: "start",
  end: "end",
};

/** Playground-only: no icon, or either kind AppIcon renders. */
const ChipIcons = { none: "none", ...AppIconIcons } as const;
type ChipIcon = keyof typeof ChipIcons;

const chipIconSources: Record<ChipIcon, ComponentProps<typeof Chip>["icon"]> = {
  none: undefined,
  hugeicon: TranslateIcon,
  mask: maskIconUrl,
};

const chipIconCode: Record<ChipIcon, JsxValue> = {
  none: undefined,
  hugeicon: expr("TranslateIcon"),
  mask: maskIconUrl,
};

// The chip's own bg-muted sits too close to the preview's bg-background.
const builtInClassName = "bg-card";
const builtInPrefixClassName = "font-mono";

function ChipDemo() {
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const [icon, setIcon] = useState<ChipIcon>(ChipIcons.hugeicon);
  const [slot, setSlot] = useState(ChipSlots.start);
  const [text, setText] = useState("i18next");
  // Chip puts no separator between prefix and text, so the sample brings its own.
  const [prefix, setPrefix] = useState("7. ");
  const [useIconThemeColor, setUseIconThemeColor] = useState(true);
  const [extraClassName, setExtraClassName] = useState("");
  const [extraPrefixClassName, setExtraPrefixClassName] = useState("");
  const [iconClassName, setIconClassName] = useState("");
  const className = cn(builtInClassName, extraClassName);
  const prefixClassName = cn(builtInPrefixClassName, extraPrefixClassName);

  const hasIcon = icon !== ChipIcons.none;

  const code = printJsx(
    jsx(
      "Chip",
      omitDefaults(
        {
          text,
          prefix: prefix || undefined,
          icon: chipIconCode[icon],
          slot: hasIcon ? slot : undefined,
          useIconThemeColor: hasIcon ? useIconThemeColor : undefined,
          className,
          prefixClassName,
          iconClassName,
        },
        { slot: ChipSlots.start, useIconThemeColor: false },
      ),
    ),
  );

  return (
    <DemoCard
      name="Chip"
      description={t(($) => $.playground.demos.chip.description)}
      code={code}
      controls={
        <>
          <DemoSelect label="icon" options={ChipIcons} value={icon} onChange={setIcon} />
          <DemoSelect
            label="slot"
            options={ChipSlots}
            value={slot}
            onChange={setSlot}
            disabled={!hasIcon}
          />
          <DemoText label="text" value={text} onChange={setText} />
          <DemoText label="prefix" value={prefix} onChange={setPrefix} />
          <DemoSwitch
            label="useIconThemeColor"
            checked={useIconThemeColor}
            onCheckedChange={setUseIconThemeColor}
            disabled={!hasIcon}
          />
          <DemoClassNames
            items={[
              {
                label: "className",
                builtIn: builtInClassName,
                value: extraClassName,
                onChange: setExtraClassName,
              },
              {
                label: "prefixClassName",
                builtIn: builtInPrefixClassName,
                value: extraPrefixClassName,
                onChange: setExtraPrefixClassName,
              },
              { label: "iconClassName", value: iconClassName, onChange: setIconClassName },
            ]}
          />
        </>
      }
    >
      <div className="flex flex-col items-center gap-4">
        <Chip
          text={text}
          prefix={prefix}
          icon={chipIconSources[icon]}
          slot={slot}
          useIconThemeColor={useIconThemeColor}
          className={className}
          prefixClassName={prefixClassName}
          iconClassName={iconClassName}
        />
        <p className="flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
          {t(($) => $.playground.demos.chip.recipe)}
          <Link
            to={`/${language}/app-icon`}
            className={cn(chip, "bg-card text-foreground underline-offset-4 hover:underline")}
          >
            AppIcon
          </Link>
        </p>
      </div>
    </DemoCard>
  );
}

export { ChipDemo };
