"use client";

import { cn } from "brucks/style";
import { Button, Tooltip } from "brucks/ui";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoText } from "@/components/modules/playground/demoText";
import { jsx, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";

const builtInClassName = "max-w-48";

function TooltipDemo() {
  const { t } = useTranslation();
  const [text, setText] = useDemoState(t(($) => $.playground.demos.tooltip.content));
  const [extraClassName, setExtraClassName] = useState("");
  const className = cn(builtInClassName, extraClassName);

  const trigger = t(($) => $.playground.demos.tooltip.trigger);
  const code = printJsx(
    jsx(
      "Tooltip",
      { trigger: jsx("Button", { type: "button", variant: "outline" }, trigger), className },
      text,
    ),
  );

  return (
    <DemoCard
      name="Tooltip"
      description={t(($) => $.playground.demos.tooltip.description)}
      code={code}
      controls={
        <>
          <DemoText label="children" value={text} onChange={setText} />
          <DemoClassName
            builtIn={builtInClassName}
            value={extraClassName}
            onChange={setExtraClassName}
          />
        </>
      }
    >
      <Tooltip
        className={className}
        trigger={
          <Button type="button" variant="outline">
            {trigger}
          </Button>
        }
      >
        {text}
      </Tooltip>
    </DemoCard>
  );
}

export { TooltipDemo };
