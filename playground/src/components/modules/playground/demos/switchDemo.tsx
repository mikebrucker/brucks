"use client";

import { Switch } from "brucks/ui";
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";

function SwitchDemo() {
  const { t } = useTranslation();
  const id = useId();
  const [checked, setChecked] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [className, setClassName] = useState("");

  const label = t(($) => $.playground.demos.switch.label);
  const code = printJsx(
    jsx(
      "Switch",
      omitDefaults(
        { id: "shuffle", checked, onCheckedChange: expr("setChecked"), disabled, className },
        { disabled: false },
      ),
    ),
    jsx("label", { htmlFor: "shuffle" }, label),
  );

  return (
    <DemoCard
      name="Switch"
      description={t(($) => $.playground.demos.switch.description)}
      code={code}
      controls={
        <>
          <DemoSwitch label="checked" checked={checked} onCheckedChange={setChecked} />
          <DemoSwitch label="disabled" checked={disabled} onCheckedChange={setDisabled} />
          <DemoClassName value={className} onChange={setClassName} />
        </>
      }
    >
      <div className="flex items-center gap-2">
        <Switch
          id={id}
          checked={checked}
          disabled={disabled}
          className={className}
          onCheckedChange={setChecked}
        />
        <label
          htmlFor={id}
          className="text-sm font-medium peer-disabled:opacity-50 hc:peer-disabled:opacity-75"
        >
          {label}
        </label>
      </div>
    </DemoCard>
  );
}

export { SwitchDemo };
