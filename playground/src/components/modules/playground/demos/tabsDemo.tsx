"use client";

import { cn } from "brucks/style";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "brucks/ui";
import { type ComponentProps, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassNames } from "@/components/modules/playground/demoClassName";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import type { PropOptions } from "@/types/playground";

/** Playground-only: the value stays a stable slug so the visible label can be translated. */
const TabsSections = {
  bands: "bands",
  stages: "stages",
  vendors: "vendors",
} as const;

const TabsOrientations: PropOptions<NonNullable<ComponentProps<typeof Tabs>["orientation"]>> = {
  horizontal: "horizontal",
  vertical: "vertical",
};

const TabsActivationModes: PropOptions<NonNullable<ComponentProps<typeof Tabs>["activationMode"]>> =
  {
    automatic: "automatic",
    manual: "manual",
  };

function TabsDemo() {
  const { t } = useTranslation();
  const [value, setValue] = useState<string>(TabsSections.bands);
  const [orientation, setOrientation] = useState(TabsOrientations.horizontal);
  const [activationMode, setActivationMode] = useState(TabsActivationModes.automatic);
  const [controlled, setControlled] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [extraClassName, setExtraClassName] = useState("");
  const [extraListClassName, setExtraListClassName] = useState("");
  const [triggerClassName, setTriggerClassName] = useState("");
  const [contentClassName, setContentClassName] = useState("");

  const isVertical = orientation === TabsOrientations.vertical;
  const builtInClassName = isVertical ? "flex w-full gap-4" : "flex w-full flex-col gap-3";
  const builtInListClassName = cn("bg-card", isVertical ? "flex-col items-stretch" : null);
  const tabsClassName = cn(builtInClassName, extraClassName);
  const listClassNames = cn(builtInListClassName, extraListClassName);
  const listLabel = t(($) => $.playground.demos.tabs.list);
  const tabs = Object.values(TabsSections).map((tab) => ({
    value: tab,
    label: t(($) => $.playground.demos.tabs[tab]),
    // brucks has no disabled style for a trigger: it looks the same, Radix just ignores it.
    disabled: disabled && tab === TabsSections.vendors,
  }));
  const panelText = (label: string) => t(($) => $.playground.demos.tabs.panel, { name: label });

  const code = printJsx(
    jsx(
      "Tabs",
      omitDefaults(
        {
          ...(controlled
            ? { value, onValueChange: expr("setSection") }
            : { defaultValue: TabsSections.stages }),
          orientation,
          activationMode,
          className: tabsClassName,
        },
        {
          orientation: TabsOrientations.horizontal,
          activationMode: TabsActivationModes.automatic,
        },
      ),
      jsx(
        "TabsList",
        { "aria-label": listLabel, className: listClassNames },
        ...tabs.map((tab) =>
          jsx(
            "TabsTrigger",
            { value: tab.value, disabled: tab.disabled || undefined, className: triggerClassName },
            tab.label,
          ),
        ),
      ),
      ...tabs.map((tab) =>
        jsx("TabsContent", { value: tab.value, className: contentClassName }, panelText(tab.label)),
      ),
    ),
  );

  return (
    <DemoCard
      name="Tabs"
      description={t(($) => $.playground.demos.tabs.description)}
      code={code}
      controls={
        <>
          <DemoSelect
            label="orientation"
            options={TabsOrientations}
            value={orientation}
            onChange={setOrientation}
          />
          <DemoSelect
            label="activationMode"
            options={TabsActivationModes}
            value={activationMode}
            onChange={setActivationMode}
          />
          <DemoSwitch
            label="controlled"
            hint={`${t(($) => $.playground.demo_only)}: ${t(($) => $.playground.uncontrolled_hint)}`}
            checked={controlled}
            onCheckedChange={setControlled}
          />
          <DemoSwitch
            label="disabled"
            hint={t(($) => $.playground.demos.tabs.disabled_hint)}
            checked={disabled}
            onCheckedChange={setDisabled}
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
                label: "TabsList className",
                builtIn: builtInListClassName,
                value: extraListClassName,
                onChange: setExtraListClassName,
              },
              {
                label: "TabsTrigger className",
                value: triggerClassName,
                onChange: setTriggerClassName,
              },
              {
                label: "TabsContent className",
                value: contentClassName,
                onChange: setContentClassName,
              },
            ]}
          />
        </>
      }
    >
      <Tabs
        // A fresh Radix root when the mode flips: defaultValue only reads on mount.
        key={controlled ? "controlled" : "uncontrolled"}
        {...(controlled
          ? { value, onValueChange: setValue }
          : { defaultValue: TabsSections.stages })}
        orientation={orientation}
        activationMode={activationMode}
        className={tabsClassName}
      >
        <TabsList aria-label={listLabel} className={listClassNames}>
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              disabled={tab.disabled}
              className={triggerClassName}
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className={contentClassName}>
            <p className="text-sm text-muted-foreground">{panelText(tab.label)}</p>
          </TabsContent>
        ))}
      </Tabs>
    </DemoCard>
  );
}

export { TabsDemo };
