"use client";

import { Textarea, type textareaVariants } from "brucks/ui";
import type { VariantProps } from "class-variance-authority";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DemoCard } from "@/components/modules/playground/demoCard";
import { DemoClassName } from "@/components/modules/playground/demoClassName";
import { DemoNumber } from "@/components/modules/playground/demoNumber";
import { DemoSelect } from "@/components/modules/playground/demoSelect";
import { DemoSwitch } from "@/components/modules/playground/demoSwitch";
import { DemoText } from "@/components/modules/playground/demoText";
import { jsx, omitDefaults, printJsx } from "@/components/modules/playground/jsxCode";
import { useDemoState } from "@/components/modules/playground/useDemoState";
import type { PropOptions } from "@/types/playground";

const TextareaVariants: PropOptions<NonNullable<VariantProps<typeof textareaVariants>["variant"]>> =
  {
    default: "default",
    outline: "outline",
    secondary: "secondary",
    ghost: "ghost",
  };

const TextareaSizes: PropOptions<NonNullable<VariantProps<typeof textareaVariants>["size"]>> = {
  default: "default",
  xs: "xs",
  sm: "sm",
  lg: "lg",
};

function TextareaDemo() {
  const { t } = useTranslation();
  const [variant, setVariant] = useState(TextareaVariants.default);
  const [size, setSize] = useState(TextareaSizes.default);
  const [placeholder, setPlaceholder] = useDemoState(
    t(($) => $.playground.demos.textarea.placeholder),
  );
  const [value, setValue] = useState("");
  const [disabled, setDisabled] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [rows, setRows] = useState(3);
  const [className, setClassName] = useState("");

  const ariaLabel = t(($) => $.playground.aria.demo_textarea);
  // The typed text stays out: the preview only holds it to stay controlled.
  const code = printJsx(
    jsx(
      "Textarea",
      omitDefaults(
        {
          variant,
          size,
          rows,
          placeholder: placeholder || undefined,
          disabled,
          "aria-invalid": invalid || undefined,
          "aria-label": ariaLabel,
          className,
        },
        { variant: TextareaVariants.default, size: TextareaSizes.default, disabled: false },
      ),
    ),
  );

  return (
    <DemoCard
      name="Textarea"
      description={t(($) => $.playground.demos.textarea.description)}
      code={code}
      controls={
        <>
          <DemoSelect
            label="variant"
            options={TextareaVariants}
            value={variant}
            onChange={setVariant}
          />
          <DemoSelect label="size" options={TextareaSizes} value={size} onChange={setSize} />
          <DemoText label="placeholder" value={placeholder} onChange={setPlaceholder} />
          <DemoSwitch label="disabled" checked={disabled} onCheckedChange={setDisabled} />
          <DemoSwitch label="aria-invalid" checked={invalid} onCheckedChange={setInvalid} />
          <DemoNumber label="rows" value={rows} onChange={setRows} min={1} max={20} />
          <DemoClassName value={className} onChange={setClassName} />
        </>
      }
    >
      <Textarea
        variant={variant}
        size={size}
        rows={rows}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-label={ariaLabel}
        value={value}
        className={className}
        onChange={(event) => setValue(event.target.value)}
      />
    </DemoCard>
  );
}

export { TextareaDemo };
