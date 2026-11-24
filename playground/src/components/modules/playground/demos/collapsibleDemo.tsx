"use client";

import { ArrowDown01Icon, MusicNote01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "brucks/style";
import { Collapsible } from "brucks/ui";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassNames } from "@/components/modules/playground/demoClassName";
import { DemoNumber } from "@/components/modules/playground/demoNumber";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { DemoText } from "@/components/modules/playground/demoText";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";

/** Playground-only: `open` is a boolean, and `uncontrolled` stands for leaving it out. */
const CollapsibleOpenStates = {
  uncontrolled: "uncontrolled",
  true: "true",
  false: "false",
} as const;
type CollapsibleOpenState = keyof typeof CollapsibleOpenStates;

/** Eight lines, so a peek clips them and scrolls. */
const lines = [1, 2, 3, 4, 5, 6, 7, 8];

const triggerClasses = {
  label: "flex min-w-0 items-center gap-2",
  icon: "size-5 shrink-0 text-theme-500",
  text: "truncate",
  chevron: "size-5 shrink-0 transition-transform group-data-[state=open]:rotate-180",
};

const builtInClassName = "bg-card rounded-secondary px-2";
const builtInContentClassName = "gap-1 px-2 pb-2";

function CollapsibleDemo() {
  const { t } = useTranslation();
  const [open, setOpen] = useState<CollapsibleOpenState>(CollapsibleOpenStates.uncontrolled);
  const [title, setTitle] = useDemoState(t(($) => $.playground.demos.collapsible.title));
  const [customTrigger, setCustomTrigger] = useState(false);
  const [defaultOpen, setDefaultOpen] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [peek, setPeek] = useState(false);
  const [collapsedHeight, setCollapsedHeight] = useState(16);
  const [duration, setDuration] = useState(300);
  const [extraClassName, setExtraClassName] = useState("");
  const [triggerClassName, setTriggerClassName] = useState("");
  const [extraContentClassName, setExtraContentClassName] = useState("");
  const className = cn(builtInClassName, extraClassName);
  const contentClassName = cn(builtInContentClassName, extraContentClassName);

  const isControlled = open !== CollapsibleOpenStates.uncontrolled;
  const triggerText = t(($) => $.playground.demos.collapsible.trigger);
  const chevronStyle = { transitionDuration: `${duration}ms` };

  const triggerCode = jsx(
    "",
    {},
    jsx(
      "span",
      { className: triggerClasses.label },
      jsx("HugeiconsIcon", {
        icon: expr("MusicNote01Icon"),
        className: triggerClasses.icon,
        "aria-hidden": true,
      }),
      jsx("span", { className: triggerClasses.text }, triggerText),
    ),
    jsx("HugeiconsIcon", {
      icon: expr("ArrowDown01Icon"),
      className: triggerClasses.chevron,
      style: chevronStyle,
      "aria-hidden": true,
    }),
  );
  const code = printJsx(
    jsx(
      "Collapsible",
      omitDefaults(
        {
          title: customTrigger ? undefined : title || undefined,
          trigger: customTrigger ? triggerCode : undefined,
          open: isControlled ? open === CollapsibleOpenStates.true : undefined,
          onOpenChange: isControlled ? expr("setOpen") : undefined,
          defaultOpen: isControlled ? undefined : defaultOpen,
          disabled,
          collapsedHeight: peek ? collapsedHeight : undefined,
          duration,
          className,
          triggerClassName,
          contentClassName,
        },
        { defaultOpen: false, disabled: false, duration: 300 },
      ),
      expr("/* … */"),
    ),
  );

  return (
    <DemoCard
      name="Collapsible"
      description={t(($) => $.playground.demos.collapsible.description)}
      code={code}
      controls={
        <>
          <DemoSelect
            label="open"
            hint={t(($) => $.playground.demos.collapsible.open_hint)}
            options={CollapsibleOpenStates}
            value={open}
            onChange={setOpen}
          />
          {/* A custom trigger replaces the title, so the title has nothing to show then. */}
          <DemoText label="title" value={title} onChange={setTitle} disabled={customTrigger} />
          <DemoSwitch
            label="trigger"
            hint={t(($) => $.playground.demos.collapsible.trigger_hint)}
            checked={customTrigger}
            onCheckedChange={setCustomTrigger}
          />
          <DemoSwitch
            label="defaultOpen"
            hint={t(($) => $.playground.demos.collapsible.default_open_hint)}
            checked={defaultOpen}
            onCheckedChange={setDefaultOpen}
            disabled={isControlled}
          />
          <DemoSwitch label="disabled" checked={disabled} onCheckedChange={setDisabled} />
          <DemoSwitch
            label="peek"
            hint={`${t(($) => $.playground.demo_only)}: ${t(($) => $.playground.demos.collapsible.peek_hint)}`}
            checked={peek}
            onCheckedChange={setPeek}
          />
          <DemoNumber
            label="collapsedHeight"
            hint={t(($) => $.playground.demos.collapsible.collapsed_height_hint)}
            value={collapsedHeight}
            onChange={setCollapsedHeight}
            min={0}
            max={96}
            disabled={!peek}
          />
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
              {
                label: "className",
                builtIn: builtInClassName,
                value: extraClassName,
                onChange: setExtraClassName,
              },
              { label: "triggerClassName", value: triggerClassName, onChange: setTriggerClassName },
              {
                label: "contentClassName",
                builtIn: builtInContentClassName,
                value: extraContentClassName,
                onChange: setExtraContentClassName,
              },
            ]}
          />
        </>
      }
    >
      <Collapsible
        // defaultOpen only reads on mount, and going back to uncontrolled should start from it.
        key={`${defaultOpen}-${isControlled}`}
        title={title}
        trigger={
          customTrigger ? (
            // Sits inside the trigger button, so nothing in here may be interactive. The trigger
            // carries `group`, which is how a custom chevron follows the open state.
            <>
              <span className={triggerClasses.label}>
                <HugeiconsIcon icon={MusicNote01Icon} className={triggerClasses.icon} aria-hidden />
                <span className={triggerClasses.text}>{triggerText}</span>
              </span>
              <HugeiconsIcon
                icon={ArrowDown01Icon}
                className={triggerClasses.chevron}
                style={chevronStyle}
                aria-hidden
              />
            </>
          ) : undefined
        }
        // Any number peeks, 0 included: it keeps the content mounted. Only undefined closes fully.
        collapsedHeight={peek ? collapsedHeight : undefined}
        defaultOpen={defaultOpen}
        open={isControlled ? open === CollapsibleOpenStates.true : undefined}
        onOpenChange={
          isControlled
            ? (next) => setOpen(next ? CollapsibleOpenStates.true : CollapsibleOpenStates.false)
            : undefined
        }
        disabled={disabled}
        duration={duration}
        className={className}
        triggerClassName={triggerClassName}
        contentClassName={contentClassName}
      >
        {lines.map((line) => (
          <p key={line} className="text-sm text-muted-foreground">
            {t(($) => $.playground.demos.accordion.item, { number: line })}
          </p>
        ))}
      </Collapsible>
    </DemoCard>
  );
}

export { CollapsibleDemo };
