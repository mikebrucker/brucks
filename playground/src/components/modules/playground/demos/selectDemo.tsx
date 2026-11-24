"use client";

import { DrumIcon, GuitarIcon, SkullIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Select } from "brucks/ui";
import { type ComponentProps, useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassNames } from "@/components/modules/playground/demoClassName";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { DemoText } from "@/components/modules/playground/demoText";
import { expr, jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";
import type { PropOptions } from "@/types/playground";

/** Sample data: genre names stay untranslated, the value is a stable slug. */
const genres = [
  { value: "progressive", label: "Progressive Metal", icon: GuitarIcon, iconName: "GuitarIcon" },
  {
    value: "technical-death",
    label: "Technical Death Metal",
    icon: SkullIcon,
    iconName: "SkullIcon",
  },
  { value: "alternative", label: "Alternative Metal", icon: DrumIcon, iconName: "DrumIcon" },
];

const SelectVariants: PropOptions<NonNullable<ComponentProps<typeof Select>["variant"]>> = {
  default: "default",
  outline: "outline",
  secondary: "secondary",
  ghost: "ghost",
  keyboard: "keyboard",
};

const SelectSizes: PropOptions<NonNullable<ComponentProps<typeof Select>["size"]>> = {
  default: "default",
  xs: "xs",
  sm: "sm",
  lg: "lg",
};

function SelectDemo() {
  const { t } = useTranslation();
  const id = useId();
  const [variant, setVariant] = useState(SelectVariants.default);
  const [size, setSize] = useState(SelectSizes.default);
  const [placeholder, setPlaceholder] = useDemoState(
    t(($) => $.playground.demos.select.placeholder),
  );
  // Always controlled: Radix shows the placeholder for "", so nothing picked is "", not undefined.
  const [value, setValue] = useState("");
  const [controlled, setControlled] = useState(true);
  const [optionIcons, setOptionIcons] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [className, setClassName] = useState("");
  const [contentClassName, setContentClassName] = useState("");

  // A picked option's icon shows in the trigger too: Radix portals the item text into it.
  const options = genres.map((genre) => ({
    value: genre.value,
    label: genre.label,
    icon: optionIcons ? (
      <HugeiconsIcon icon={genre.icon} className="size-4" aria-hidden="true" />
    ) : undefined,
  }));

  const label = t(($) => $.playground.demos.select.label);
  const code = printJsx(
    jsx("label", { htmlFor: "genre" }, label),
    jsx(
      "Select",
      omitDefaults(
        {
          id: "genre",
          variant,
          size,
          options: genres.map((genre) => ({
            value: genre.value,
            label: genre.label,
            icon: optionIcons
              ? jsx("HugeiconsIcon", {
                  icon: expr(genre.iconName),
                  className: "size-4",
                  "aria-hidden": "true",
                })
              : undefined,
          })),
          placeholder: placeholder || undefined,
          ...(controlled
            ? { value, onValueChange: expr("setGenre") }
            : { defaultValue: genres[0].value }),
          disabled,
          className,
          contentClassName,
        },
        { variant: SelectVariants.default, size: SelectSizes.default, disabled: false },
      ),
    ),
  );

  return (
    <DemoCard
      name="Select"
      description={t(($) => $.playground.demos.select.description)}
      code={code}
      controls={
        <>
          <DemoSelect
            label="variant"
            options={SelectVariants}
            value={variant}
            onChange={setVariant}
          />
          <DemoSelect label="size" options={SelectSizes} value={size} onChange={setSize} />
          <DemoText label="placeholder" value={placeholder} onChange={setPlaceholder} />
          <DemoSwitch
            label="options[].icon"
            checked={optionIcons}
            onCheckedChange={setOptionIcons}
          />
          <DemoSwitch
            label="controlled"
            hint={`${t(($) => $.playground.demo_only)}: ${t(($) => $.playground.uncontrolled_hint)}`}
            checked={controlled}
            onCheckedChange={setControlled}
          />
          <DemoSwitch label="disabled" checked={disabled} onCheckedChange={setDisabled} />
          <DemoClassNames
            items={[
              { label: "className", value: className, onChange: setClassName },
              { label: "contentClassName", value: contentClassName, onChange: setContentClassName },
            ]}
          />
        </>
      }
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <Select
          // A fresh Radix root when the mode flips: defaultValue only reads on mount.
          key={controlled ? "controlled" : "uncontrolled"}
          id={id}
          variant={variant}
          size={size}
          options={options}
          placeholder={placeholder}
          disabled={disabled}
          className={className}
          contentClassName={contentClassName}
          {...(controlled ? { value, onValueChange: setValue } : { defaultValue: genres[0].value })}
        />
      </div>
    </DemoCard>
  );
}

export { SelectDemo };
