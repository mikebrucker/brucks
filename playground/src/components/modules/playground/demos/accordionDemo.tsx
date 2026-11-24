"use client";

import { FavouriteIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { chip, cn } from "brucks/style";
import { Accordion, Button, type HeadingLevel } from "brucks/ui";
import { type ComponentProps, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassNames } from "@/components/modules/playground/demoClassName";
import { DemoNumber } from "@/components/modules/playground/demoNumber";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { DemoText } from "@/components/modules/playground/demoText";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";
import type { PropOptions } from "@/types/playground";

const AccordionSizes: PropOptions<NonNullable<ComponentProps<typeof Accordion>["size"]>> = {
  xs: "xs",
  sm: "sm",
  md: "md",
  lg: "lg",
  xl: "xl",
  "2xl": "2xl",
};

/** Playground-only: `HeadingLevel` is a number, and an option map needs string keys. */
const AccordionHeadingLevels: PropOptions<`${HeadingLevel}`> = {
  "2": "2",
  "3": "3",
  "4": "4",
  "5": "5",
  "6": "6",
};

/** Sound: every key of `AccordionHeadingLevels` is a `HeadingLevel` written as a string. */
const toHeadingLevel = (level: `${HeadingLevel}`) => Number(level) as HeadingLevel;

/** brucks makes a number px and passes a string through raw, so a typed "16" alone is invalid CSS. */
const toStickyOffset = (text: string) => {
  const offset = text.trim();
  if (offset === "") return undefined;
  return /^-?\d+(\.\d+)?$/.test(offset) ? Number(offset) : offset;
};

/** Enough lines to scroll the sticky box past the header. */
const stickyLines = Array.from({ length: 12 }, (_, index) => index + 1);

const builtInClassNames = "bg-card rounded-secondary px-4";

function AccordionDemo() {
  const { t } = useTranslation();
  const [size, setSize] = useState(AccordionSizes.md);
  const [headingLevel, setHeadingLevel] = useState(AccordionHeadingLevels["3"]);
  const [title, setTitle] = useDemoState(t(($) => $.playground.demos.accordion.title));
  const [subtitle, setSubtitle] = useDemoState(t(($) => $.playground.demos.accordion.subtitle));
  const [defaultOpen, setDefaultOpen] = useState(true);
  const [withActionButton, setWithActionButton] = useState(false);
  const [withTrailing, setWithTrailing] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [stickyOffset, setStickyOffset] = useState("0");
  const [favourite, setFavourite] = useState(false);
  const [duration, setDuration] = useState(300);
  const [extraClassNames, setExtraClassNames] = useState("");
  const [titleClassName, setTitleClassName] = useState("");
  const [subtitleClassName, setSubtitleClassName] = useState("");
  const [headerClassName, setHeaderClassName] = useState("");
  const [triggerClassName, setTriggerClassName] = useState("");
  const [contentClassName, setContentClassName] = useState("");
  const classNames = cn(builtInClassNames, extraClassNames);

  const favouriteLabel = t(($) => $.playground.demos.accordion.favourite);
  const trailingText = t(($) => $.playground.demos.accordion.trailing);
  const code = printJsx(
    jsx(
      "Accordion",
      omitDefaults(
        {
          title,
          subtitle: subtitle || undefined,
          size,
          headingLevel: toHeadingLevel(headingLevel),
          defaultOpen,
          duration,
          sticky,
          stickyOffset: sticky ? toStickyOffset(stickyOffset) : undefined,
          actionButton: withActionButton
            ? jsx(
                "Button",
                {
                  type: "button",
                  size: "icon-sm",
                  variant: "ghost",
                  "aria-label": favouriteLabel,
                  "aria-pressed": expr("favourite"),
                  onClick: expr("() => setFavourite(!favourite)"),
                },
                jsx("HugeiconsIcon", {
                  icon: expr("FavouriteIcon"),
                  className: expr('cn("size-5", favourite && "text-theme-500")'),
                }),
              )
            : undefined,
          trailing: withTrailing
            ? jsx(
                "span",
                { className: expr('cn(chip, "shrink-0 text-xs tracking-normal")') },
                trailingText,
              )
            : undefined,
          classNames,
          titleClassName,
          subtitleClassName,
          headerClassName,
          triggerClassName,
          contentClassName,
        },
        {
          size: AccordionSizes.md,
          headingLevel: 3,
          defaultOpen: true,
          duration: 300,
          sticky: false,
          stickyOffset: 0,
        },
      ),
      expr("/* … */"),
    ),
  );

  const accordion = (
    <Accordion
      // defaultOpen only reads on mount, so it remounts. duration is read live and needs no key.
      key={String(defaultOpen)}
      title={title}
      subtitle={subtitle === "" ? undefined : subtitle}
      size={size}
      headingLevel={toHeadingLevel(headingLevel)}
      defaultOpen={defaultOpen}
      duration={duration}
      sticky={sticky}
      stickyOffset={sticky ? toStickyOffset(stickyOffset) : undefined}
      actionButton={
        withActionButton ? (
          // Beside the trigger, not in it: a click toggles the heart and leaves the panel alone.
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            aria-label={favouriteLabel}
            aria-pressed={favourite}
            onClick={() => setFavourite((current) => !current)}
          >
            <HugeiconsIcon
              icon={FavouriteIcon}
              className={cn("size-5", favourite ? "text-theme-500" : null)}
            />
          </Button>
        ) : undefined
      }
      trailing={
        withTrailing ? (
          // Inside the trigger, so clicking the badge toggles the panel like the title does.
          <span className={cn(chip, "shrink-0 text-xs tracking-normal")}>{trailingText}</span>
        ) : undefined
      }
      classNames={classNames}
      titleClassName={titleClassName}
      subtitleClassName={subtitleClassName}
      headerClassName={headerClassName}
      triggerClassName={triggerClassName}
      contentClassName={contentClassName}
    >
      <p className="text-sm text-muted-foreground">
        {t(($) => $.playground.demos.accordion.children)}
      </p>
      <p className="text-sm text-muted-foreground">
        {t(($) => $.playground.demos.accordion.item, { number: 1 })}
      </p>
      <p className="text-sm text-muted-foreground">
        {t(($) => $.playground.demos.accordion.item, { number: 2 })}
      </p>
      {(sticky ? stickyLines.slice(2) : [3]).map((line) => (
        <p key={line} className="text-sm text-muted-foreground last:pb-2">
          {t(($) => $.playground.demos.accordion.item, { number: line })}
        </p>
      ))}
    </Accordion>
  );

  return (
    <DemoCard
      name="Accordion"
      description={t(($) => $.playground.demos.accordion.description)}
      code={code}
      controls={
        <>
          <DemoSelect label="size" options={AccordionSizes} value={size} onChange={setSize} />
          <DemoSelect
            label="headingLevel"
            hint={t(($) => $.playground.demos.accordion.heading_level_hint)}
            options={AccordionHeadingLevels}
            value={headingLevel}
            onChange={setHeadingLevel}
          />
          <DemoText label="title" value={title} onChange={setTitle} />
          <DemoText label="subtitle" value={subtitle} onChange={setSubtitle} />
          <DemoText
            label="stickyOffset"
            hint={t(($) => $.playground.demos.accordion_group.sticky_offset_hint)}
            placeholder="0"
            value={stickyOffset}
            onChange={setStickyOffset}
            disabled={!sticky}
            stacked
          />
          <DemoSwitch label="defaultOpen" checked={defaultOpen} onCheckedChange={setDefaultOpen} />
          <DemoSwitch
            label="actionButton"
            checked={withActionButton}
            onCheckedChange={setWithActionButton}
          />
          <DemoSwitch label="trailing" checked={withTrailing} onCheckedChange={setWithTrailing} />
          <DemoSwitch
            label="sticky"
            hint={t(($) => $.playground.demos.accordion.sticky_hint)}
            checked={sticky}
            onCheckedChange={setSticky}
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
                label: "classNames",
                builtIn: builtInClassNames,
                value: extraClassNames,
                onChange: setExtraClassNames,
              },
              { label: "titleClassName", value: titleClassName, onChange: setTitleClassName },
              {
                label: "subtitleClassName",
                value: subtitleClassName,
                onChange: setSubtitleClassName,
              },
              { label: "headerClassName", value: headerClassName, onChange: setHeaderClassName },
              { label: "triggerClassName", value: triggerClassName, onChange: setTriggerClassName },
              { label: "contentClassName", value: contentClassName, onChange: setContentClassName },
            ]}
          />
        </>
      }
    >
      {sticky ? (
        // The scroll box the header pins in: no overflow-hidden or transform in between.
        <div className="max-h-48 w-full overflow-y-auto rounded-secondary">{accordion}</div>
      ) : (
        accordion
      )}
    </DemoCard>
  );
}

export { AccordionDemo, AccordionHeadingLevels, AccordionSizes, toHeadingLevel, toStickyOffset };
