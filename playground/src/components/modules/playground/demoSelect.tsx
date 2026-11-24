"use client";

import { isKeyOf } from "brucks/blucks";
import { Select } from "brucks/ui";
import { useId } from "react";
import { DemoControl } from "@/components/modules/playground/demoControl";

interface DemoSelectProps<TValue extends string> {
  label: string;
  /** Shown under the label. brucks's Select takes no aria-describedby, so it isn't announced. */
  hint?: string;
  options: Record<TValue, TValue>;
  value: TValue;
  stacked?: boolean;
  disabled?: boolean;
  onChange: (value: TValue) => void;
}

function DemoSelect<TValue extends string>({
  label,
  hint,
  options,
  value,
  stacked,
  disabled,
  onChange,
}: DemoSelectProps<TValue>) {
  const id = useId();
  return (
    <DemoControl label={label} hint={hint} htmlFor={id} stacked={stacked}>
      <Select
        id={id}
        size="sm"
        className={stacked ? "w-full" : "min-w-36"}
        options={Object.keys(options).map((option) => ({ value: option, label: option }))}
        value={value}
        disabled={disabled}
        onValueChange={(next) => {
          if (isKeyOf(options, next)) onChange(next);
        }}
      />
    </DemoControl>
  );
}

export { DemoSelect };
