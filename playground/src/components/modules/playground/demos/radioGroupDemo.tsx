"use client";

import { cn } from "brucks/style";
import { RadioGroup, RadioGroupItem } from "brucks/ui";
import { type ComponentProps, useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import type { PropOptions } from "@/types/playground";

/** Playground-only: the value stays a stable slug so the visible label can be translated. */
const RadioFormats = {
  vinyl: "vinyl",
  cassette: "cassette",
  cd: "cd",
} as const;

const RadioGroupOrientations: PropOptions<
  NonNullable<ComponentProps<typeof RadioGroup>["orientation"]>
> = {
  horizontal: "horizontal",
  vertical: "vertical",
};

function RadioGroupDemo() {
  const { t } = useTranslation();
  const labelId = useId();
  const itemId = useId();
  const [value, setValue] = useState<string>(RadioFormats.vinyl);
  const [orientation, setOrientation] = useState(RadioGroupOrientations.vertical);
  const [disabled, setDisabled] = useState(false);
  const [itemDisabled, setItemDisabled] = useState(false);
  const [extraClassName, setExtraClassName] = useState("");

  // orientation only steers the arrow keys, so the row layout comes from the className.
  const builtInClassName =
    orientation === RadioGroupOrientations.horizontal ? "flex-row gap-4" : undefined;
  const groupClassName = cn(builtInClassName, extraClassName);
  const label = t(($) => $.playground.demos.radio_group.label);
  const code = printJsx(
    jsx("p", { id: "format" }, label),
    jsx(
      "RadioGroup",
      omitDefaults(
        {
          "aria-labelledby": "format",
          value,
          onValueChange: expr("setFormat"),
          orientation,
          disabled,
          className: groupClassName,
        },
        { disabled: false },
      ),
      ...Object.values(RadioFormats).map((option) =>
        jsx(
          "div",
          { className: "flex items-center gap-2" },
          jsx("RadioGroupItem", {
            id: option,
            value: option,
            disabled: (itemDisabled && option === RadioFormats.cassette) || undefined,
          }),
          jsx(
            "label",
            { htmlFor: option },
            t(($) => $.playground.demos.radio_group[option]),
          ),
        ),
      ),
    ),
  );

  return (
    <DemoCard
      name="RadioGroup"
      description={t(($) => $.playground.demos.radio_group.description)}
      code={code}
      controls={
        <>
          <DemoSelect
            label="orientation"
            options={RadioGroupOrientations}
            value={orientation}
            onChange={setOrientation}
          />
          <DemoSwitch label="disabled" checked={disabled} onCheckedChange={setDisabled} />
          {/* `disabled` on the second RadioGroupItem only. */}
          <DemoSwitch
            label="RadioGroupItem disabled"
            checked={itemDisabled}
            onCheckedChange={setItemDisabled}
          />
          <DemoClassName
            builtIn={builtInClassName}
            value={extraClassName}
            onChange={setExtraClassName}
          />
        </>
      }
    >
      <div className="flex flex-col gap-2">
        <p id={labelId} className="text-sm font-semibold">
          {label}
        </p>
        <RadioGroup
          aria-labelledby={labelId}
          value={value}
          onValueChange={setValue}
          orientation={orientation}
          disabled={disabled}
          className={groupClassName}
        >
          {Object.values(RadioFormats).map((option) => (
            <div key={option} className="flex items-center gap-2">
              <RadioGroupItem
                id={`${itemId}-${option}`}
                value={option}
                disabled={itemDisabled && option === RadioFormats.cassette}
              />
              <label
                htmlFor={`${itemId}-${option}`}
                className="text-sm font-medium peer-disabled:opacity-50 hc:peer-disabled:opacity-75"
              >
                {t(($) => $.playground.demos.radio_group[option])}
              </label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </DemoCard>
  );
}

export { RadioGroupDemo };
