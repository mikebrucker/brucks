"use client";

import { Checkbox } from "brucks/ui";
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";

function CheckboxDemo() {
  const { t } = useTranslation();
  const id = useId();
  const [checked, setChecked] = useState(true);
  const [indeterminate, setIndeterminate] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [className, setClassName] = useState("");

  const label = t(($) => $.playground.demos.checkbox.label);
  const code = printJsx(
    jsx(
      "Checkbox",
      omitDefaults(
        {
          id: "terms",
          checked: indeterminate ? "indeterminate" : checked,
          onCheckedChange: expr("setChecked"),
          disabled,
          className,
        },
        { disabled: false },
      ),
    ),
    jsx("label", { htmlFor: "terms" }, label),
  );

  return (
    <DemoCard
      name="Checkbox"
      description={t(($) => $.playground.demos.checkbox.description)}
      code={code}
      controls={
        <>
          {/* Radix takes `checked="indeterminate"`, which hides the boolean until it is off. */}
          <DemoSwitch
            label="checked"
            checked={checked}
            disabled={indeterminate}
            onCheckedChange={setChecked}
          />
          <DemoSwitch
            label="indeterminate"
            checked={indeterminate}
            onCheckedChange={setIndeterminate}
          />
          <DemoSwitch label="disabled" checked={disabled} onCheckedChange={setDisabled} />
          <DemoClassName value={className} onChange={setClassName} />
        </>
      }
    >
      <div className="flex items-center gap-2">
        <Checkbox
          id={id}
          checked={indeterminate ? "indeterminate" : checked}
          disabled={disabled}
          className={className}
          onCheckedChange={(next) => {
            setIndeterminate(false);
            setChecked(next === true);
          }}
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

export { CheckboxDemo };
