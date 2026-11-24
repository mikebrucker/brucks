"use client";

import { ScrollToTopFab } from "brucks/blucks";
import type { fabVariants } from "brucks/ui";
import type { VariantProps } from "class-variance-authority";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoNumber } from "@/components/modules/playground/demoNumber";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import type { PropOptions } from "@/types/playground";

const Positions: PropOptions<NonNullable<VariantProps<typeof fabVariants>["position"]>> = {
  "bottom-right": "bottom-right",
  "bottom-left": "bottom-left",
  inline: "inline",
};

/** Enough rows that the box scrolls past the highest `screensBeforeVisible` the control allows. */
const lines = Array.from({ length: 60 }, (_, index) => index + 1);

function ScrollToTopFabDemo() {
  const { t } = useTranslation();
  const [position, setPosition] = useState(Positions["bottom-right"]);
  const [screensBeforeVisible, setScreensBeforeVisible] = useState(2.5);
  const [theme, setTheme] = useState(false);
  const [className, setClassName] = useState("");

  const code = printJsx(
    jsx(
      "ScrollToTopFab",
      omitDefaults(
        { position, screensBeforeVisible, theme, className },
        { position: Positions["bottom-right"], screensBeforeVisible: 2.5, theme: false },
      ),
    ),
  );

  return (
    <DemoCard
      name="ScrollToTopFab"
      description={t(($) => $.playground.demos.scroll_to_top_fab.description)}
      code={code}
      // Load-bearing: the transform makes the box the containing block for the fixed positions.
      previewClassName="relative transform-gpu overflow-hidden p-0"
      controls={
        <>
          <DemoSelect
            label="position"
            options={Positions}
            value={position}
            onChange={setPosition}
          />
          <DemoNumber
            label="screensBeforeVisible"
            hint={t(($) => $.playground.demos.scroll_to_top_fab.screens_hint)}
            value={screensBeforeVisible}
            onChange={setScreensBeforeVisible}
            min={0}
            max={4}
            step={0.5}
          />
          <DemoSwitch label="theme" checked={theme} onCheckedChange={setTheme} />
          <DemoClassName value={className} onChange={setClassName} />
        </>
      }
    >
      <section
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling box has to be focusable to scroll by keyboard
        tabIndex={0}
        aria-label={t(($) => $.playground.demos.scroll_to_top_fab.region)}
        className="flex h-48 w-full flex-col gap-1 overflow-y-auto p-4 text-sm text-muted-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset"
      >
        {lines.map((number) => (
          <p key={number}>{t(($) => $.playground.demos.scroll_to_top_fab.line, { number })}</p>
        ))}
        <ScrollToTopFab
          position={position}
          screensBeforeVisible={screensBeforeVisible}
          theme={theme}
          className={className}
        />
      </section>
    </DemoCard>
  );
}

export { ScrollToTopFabDemo };
