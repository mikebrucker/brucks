"use client";

import { Accordion, AccordionGroup, Button } from "brucks/ui";
import { type ComponentProps, useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassNames } from "@/components/modules/playground/demoClassName";
import { DemoNumber } from "@/components/modules/playground/demoNumber";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import {
  AccordionHeadingLevels,
  AccordionSizes,
  toHeadingLevel,
  toStickyOffset,
} from "@/components/modules/playground/demos/accordionDemo";
import { DemoText } from "@/components/modules/playground/demoText";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import type { PropOptions } from "@/types/playground";

type AccordionGroupProps = ComponentProps<typeof AccordionGroup>;
type AccordionGroupDefaultOpen = NonNullable<AccordionGroupProps["defaultOpen"]>;

const AccordionGroupTypes: PropOptions<NonNullable<AccordionGroupProps["type"]>> = {
  multiple: "multiple",
  single: "single",
};

/** Playground-only: `defaultOpen` is `boolean | "first"`, and an option map needs string keys. */
const AccordionGroupDefaultOpens: PropOptions<`${AccordionGroupDefaultOpen}`> = {
  false: "false",
  true: "true",
  first: "first",
};

const toDefaultOpen = (value: `${AccordionGroupDefaultOpen}`): AccordionGroupDefaultOpen =>
  value === "first" ? "first" : value === "true";

/** Six lines each, so two open sections already scroll the box. */
const sections = [1, 2, 3, 4];
const lines = [1, 2, 3, 4, 5, 6];
const sectionValue = (section: number) => `section-${section}`;
/** Sets its own `size` (and `defaultOpen`, when picked), so the group's do not reach it. */
const ownSizeSection = 4;

/** Playground-only: `inherit` leaves the child's own `defaultOpen` out. */
const ChildDefaultOpens = {
  inherit: "inherit",
  true: "true",
  false: "false",
} as const;
type ChildDefaultOpen = keyof typeof ChildDefaultOpens;

const toChildDefaultOpen = (value: ChildDefaultOpen) =>
  value === ChildDefaultOpens.inherit ? undefined : value === ChildDefaultOpens.true;

function AccordionGroupDemo() {
  const { t } = useTranslation();
  const idPrefix = useId();
  const [type, setType] = useState(AccordionGroupTypes.multiple);
  const [defaultOpen, setDefaultOpen] = useState(AccordionGroupDefaultOpens.false);
  const [size, setSize] = useState(AccordionSizes.md);
  const [headingLevel, setHeadingLevel] = useState(AccordionHeadingLevels["3"]);
  const [stickyOffset, setStickyOffset] = useState("0");
  const [collapsible, setCollapsible] = useState(true);
  const [controlled, setControlled] = useState(false);
  const [childDefaultOpen, setChildDefaultOpen] = useState<ChildDefaultOpen>(
    ChildDefaultOpens.inherit,
  );
  const [sticky, setSticky] = useState(true);
  const [duration, setDuration] = useState(300);
  const [className, setClassName] = useState("");
  const [stickyClassName, setStickyClassName] = useState("");
  // The controlled values. `type` changes their shape, so each branch keeps its own.
  const [single, setSingle] = useState("");
  const [multiple, setMultiple] = useState<Array<string>>([]);

  const isSingle = type === AccordionGroupTypes.single;

  const collapseAll = () => {
    setSingle("");
    setMultiple([]);
  };

  const groupProps = {
    defaultOpen: toDefaultOpen(defaultOpen),
    sticky,
    stickyOffset: toStickyOffset(stickyOffset),
    stickyClassName,
    size,
    duration,
    headingLevel: toHeadingLevel(headingLevel),
    className,
  };
  // defaultOpen only reads on mount, and a new type or control mode needs a fresh Radix root.
  const remountKey = `${type}-${defaultOpen}-${childDefaultOpen}-${controlled}`;

  const sectionProps = (section: number) => ({
    value: sectionValue(section),
    title: t(($) => $.playground.demos.accordion_group.section, { number: section }),
    subtitle:
      section === ownSizeSection
        ? t(($) => $.playground.demos.accordion_group.own_size)
        : undefined,
    size: section === ownSizeSection ? AccordionSizes.sm : undefined,
    defaultOpen: section === ownSizeSection ? toChildDefaultOpen(childDefaultOpen) : undefined,
    contentClassName: "px-2 pb-3",
  });

  const value = isSingle ? single : multiple;
  const code = printJsx(
    jsx(
      "AccordionGroup",
      omitDefaults(
        {
          type,
          collapsible: isSingle ? collapsible : undefined,
          value: controlled ? value : undefined,
          onValueChange: controlled
            ? expr(isSingle ? "setOpenSection" : "setOpenSections")
            : undefined,
          ...groupProps,
          defaultOpen: controlled ? undefined : groupProps.defaultOpen,
        },
        {
          type: AccordionGroupTypes.multiple,
          collapsible: true,
          defaultOpen: false,
          sticky: true,
          stickyOffset: 0,
          size: AccordionSizes.md,
          duration: 300,
          headingLevel: 3,
        },
      ),
      ...sections.map((section) => {
        const props = sectionProps(section);
        return jsx(
          "Accordion",
          { ...props, defaultOpen: controlled ? undefined : props.defaultOpen },
          expr("/* … */"),
        );
      }),
    ),
  );

  const children = sections.map((section) => (
    <Accordion key={section} id={`${idPrefix}-${sectionValue(section)}`} {...sectionProps(section)}>
      {lines.map((line) => (
        <p key={line} className="text-sm text-muted-foreground">
          {t(($) => $.playground.demos.accordion_group.line, { section, line })}
        </p>
      ))}
    </Accordion>
  ));

  return (
    <DemoCard
      name="AccordionGroup"
      description={t(($) => $.playground.demos.accordion_group.description)}
      code={code}
      controls={
        <>
          <DemoSelect label="type" options={AccordionGroupTypes} value={type} onChange={setType} />
          <DemoSelect
            label="defaultOpen"
            hint={t(($) => $.playground.demos.accordion_group.default_open_hint)}
            options={AccordionGroupDefaultOpens}
            value={defaultOpen}
            onChange={setDefaultOpen}
            disabled={controlled}
          />
          <DemoSelect
            label="Accordion defaultOpen"
            hint={t(($) => $.playground.demos.accordion_group.child_default_open_hint)}
            options={ChildDefaultOpens}
            value={childDefaultOpen}
            onChange={setChildDefaultOpen}
            disabled={controlled}
          />
          <DemoSelect label="size" options={AccordionSizes} value={size} onChange={setSize} />
          <DemoSelect
            label="headingLevel"
            hint={t(($) => $.playground.demos.accordion.heading_level_hint)}
            options={AccordionHeadingLevels}
            value={headingLevel}
            onChange={setHeadingLevel}
          />
          <DemoText
            label="stickyOffset"
            hint={t(($) => $.playground.demos.accordion_group.sticky_offset_hint)}
            placeholder="0"
            value={stickyOffset}
            onChange={setStickyOffset}
            stacked
          />
          {controlled ? <DemoText label="value" value={JSON.stringify(value)} stacked /> : null}
          <DemoSwitch
            label="collapsible"
            hint={t(($) => $.playground.demos.accordion_group.collapsible_hint)}
            checked={collapsible}
            onCheckedChange={setCollapsible}
            disabled={!isSingle}
          />
          <DemoSwitch
            label="controlled"
            hint={`${t(($) => $.playground.demo_only)}: ${t(($) => $.playground.demos.accordion_group.controlled_hint)}`}
            checked={controlled}
            onCheckedChange={setControlled}
          />
          <DemoSwitch label="sticky" checked={sticky} onCheckedChange={setSticky} />
          <DemoNumber
            label="duration"
            hint={t(($) => $.playground.milliseconds)}
            value={duration}
            onChange={setDuration}
            min={0}
            step={50}
          />
          <DemoClassNames
            items={[
              { label: "className", value: className, onChange: setClassName },
              { label: "stickyClassName", value: stickyClassName, onChange: setStickyClassName },
            ]}
          />
        </>
      }
    >
      <div className="flex w-full flex-col gap-2">
        {controlled ? (
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              // A single group holds one open panel at most.
              disabled={isSingle}
              onClick={() => setMultiple(sections.map(sectionValue))}
            >
              {t(($) => $.playground.demos.accordion_group.expand_all)}
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={collapseAll}>
              {t(($) => $.playground.demos.accordion_group.collapse_all)}
            </Button>
          </div>
        ) : null}
        {/* The scroll container. Nothing between it and the headers may clip or transform
            (no overflow-hidden, transform, filter or contain), or the headers stop pinning. */}
        <div className="max-h-72 w-full overflow-y-auto rounded-secondary bg-background">
          {isSingle ? (
            <AccordionGroup
              key={remountKey}
              type="single"
              collapsible={collapsible}
              value={controlled ? single : undefined}
              onValueChange={controlled ? setSingle : undefined}
              {...groupProps}
            >
              {children}
            </AccordionGroup>
          ) : (
            <AccordionGroup
              key={remountKey}
              type="multiple"
              value={controlled ? multiple : undefined}
              onValueChange={controlled ? setMultiple : undefined}
              {...groupProps}
            >
              {children}
            </AccordionGroup>
          )}
        </div>
      </div>
    </DemoCard>
  );
}

export { AccordionGroupDemo };
