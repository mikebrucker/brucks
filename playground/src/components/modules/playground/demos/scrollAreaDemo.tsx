"use client";

import { cn } from "brucks/style";
import { Button, ScrollArea, ScrollBar } from "brucks/ui";
import { type ComponentProps, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassNames } from "@/components/modules/playground/demoClassName";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import type { PropOptions } from "@/types/playground";

type ScrollAreaOrientation = NonNullable<ComponentProps<typeof ScrollArea>["orientation"]>;

const ScrollAreaOrientations: PropOptions<ScrollAreaOrientation> = {
  vertical: "vertical",
  horizontal: "horizontal",
};

const ScrollAreaTypes: PropOptions<NonNullable<ComponentProps<typeof ScrollArea>["type"]>> = {
  hover: "hover",
  auto: "auto",
  always: "always",
  scroll: "scroll",
};

/** Playground-only: a vertical area needs a fixed height, a horizontal one only a width. */
const ScrollAreaClassNames: Record<ScrollAreaOrientation, string> = {
  vertical: "h-40 w-full rounded-secondary bg-card",
  horizontal: "w-full rounded-secondary bg-card",
};

const paragraphs = Array.from({ length: 12 }, (_, index) => index + 1);

const genres = [
  "Ambient",
  "Black metal",
  "Blues",
  "Death metal",
  "Djent",
  "Doom",
  "Drum and bass",
  "Dub",
  "Folk",
  "Funk",
  "Grindcore",
  "Hardcore",
  "Industrial",
  "Jazz",
  "Mathcore",
  "Noise rock",
  "Post-rock",
  "Prog",
  "Shoegaze",
  "Sludge",
];

function ScrollAreaDemo() {
  const { t } = useTranslation();
  const [orientation, setOrientation] = useState(ScrollAreaOrientations.vertical);
  const [type, setType] = useState(ScrollAreaTypes.hover);
  const [secondAxis, setSecondAxis] = useState(false);
  const [extraClassName, setExtraClassName] = useState("");
  const [scrollBarClassName, setScrollBarClassName] = useState("");

  const isVertical = orientation === ScrollAreaOrientations.vertical;
  // brucks's own bar covers the given axis; a ScrollBar child adds the other one.
  const withScrollBar = isVertical && secondAxis;
  const builtInClassName = ScrollAreaClassNames[orientation];
  const className = cn(builtInClassName, extraClassName);

  const code = printJsx(
    jsx(
      "ScrollArea",
      omitDefaults(
        { orientation, type, className },
        { orientation: ScrollAreaOrientations.vertical, type: ScrollAreaTypes.hover },
      ),
      expr("/* … */"),
      withScrollBar
        ? jsx("ScrollBar", { orientation: "horizontal", className: scrollBarClassName })
        : null,
    ),
  );

  return (
    <DemoCard
      name="ScrollArea"
      description={t(($) => $.playground.demos.scroll_area.description)}
      code={code}
      controls={
        <>
          <DemoSelect
            label="orientation"
            hint={t(($) => $.playground.demos.scroll_area.orientation_hint)}
            options={ScrollAreaOrientations}
            value={orientation}
            onChange={setOrientation}
          />
          <DemoSelect
            label="type"
            hint={t(($) => $.playground.demos.scroll_area.type_hint)}
            options={ScrollAreaTypes}
            value={type}
            onChange={setType}
          />
          <DemoSwitch
            label="ScrollBar"
            hint={t(($) => $.playground.demos.scroll_area.scroll_bar_hint)}
            checked={secondAxis}
            onCheckedChange={setSecondAxis}
            disabled={!isVertical}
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
                label: "ScrollBar className",
                value: scrollBarClassName,
                onChange: setScrollBarClassName,
              },
            ]}
          />
        </>
      }
    >
      <ScrollArea
        // A fresh root per axis: brucks mounts exactly one ScrollBar, for the axis it was given.
        key={`${orientation}-${withScrollBar}`}
        orientation={orientation}
        type={type}
        className={className}
      >
        {isVertical ? (
          <div className={cn("flex flex-col gap-2 p-3 pr-4", withScrollBar ? "w-3xl pb-4" : null)}>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-sm text-muted-foreground">
                {t(($) => $.playground.demos.scroll_area.paragraph, { number: paragraph })}
              </p>
            ))}
          </div>
        ) : (
          // The viewport measures the single block it is handed, so the row brings its own flex box.
          <div className="flex w-max gap-1 p-2 pb-3">
            {genres.map((genre) => (
              <Button key={genre} type="button" size="sm" variant="outline" className="shrink-0">
                {genre}
              </Button>
            ))}
          </div>
        )}
        {withScrollBar ? (
          <ScrollBar orientation="horizontal" className={scrollBarClassName} />
        ) : null}
      </ScrollArea>
    </DemoCard>
  );
}

export { ScrollAreaDemo };
