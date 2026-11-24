"use client";

import { Separator } from "brucks/ui";
import { type ComponentProps, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import type { PropOptions } from "@/types/playground";

const SeparatorOrientations: PropOptions<
  NonNullable<ComponentProps<typeof Separator>["orientation"]>
> = {
  horizontal: "horizontal",
  vertical: "vertical",
};

function SeparatorDemo() {
  const { t } = useTranslation();
  const [orientation, setOrientation] = useState(SeparatorOrientations.horizontal);
  const [decorative, setDecorative] = useState(true);
  const [className, setClassName] = useState("");

  const isVertical = orientation === SeparatorOrientations.vertical;
  const code = printJsx(
    jsx(
      "Separator",
      omitDefaults(
        { orientation, decorative, className },
        { orientation: SeparatorOrientations.horizontal, decorative: true },
      ),
    ),
  );

  return (
    <DemoCard
      name="Separator"
      description={t(($) => $.playground.demos.separator.description)}
      code={code}
      controls={
        <>
          <DemoSelect
            label="orientation"
            options={SeparatorOrientations}
            value={orientation}
            onChange={setOrientation}
          />
          <DemoSwitch
            label="decorative"
            hint={t(($) => $.playground.demos.separator.decorative_hint)}
            checked={decorative}
            onCheckedChange={setDecorative}
          />
          <DemoClassName value={className} onChange={setClassName} />
        </>
      }
    >
      <div
        className={
          isVertical ? "flex h-16 items-center gap-3" : "flex w-full flex-col items-center gap-3"
        }
      >
        <p className="text-sm text-muted-foreground">
          {t(($) => $.playground.demos.separator.before)}
        </p>
        {/* brucks sets decorative before spreading props, so false gives a real role="separator". */}
        <Separator orientation={orientation} decorative={decorative} className={className} />
        <p className="text-sm text-muted-foreground">
          {t(($) => $.playground.demos.separator.after)}
        </p>
      </div>
    </DemoCard>
  );
}

export { SeparatorDemo };
