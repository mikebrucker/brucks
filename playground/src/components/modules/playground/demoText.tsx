"use client";

import { Input } from "brucks/ui";
import { useId } from "react";
import { DemoControl, hintIdFor } from "@/components/modules/playground/demoControl";

interface DemoTextProps {
  label: string;
  hint?: string;
  value: string;
  placeholder?: string;
  stacked?: boolean;
  disabled?: boolean;
  /** The id of an element outside the control that also describes the field. */
  describedBy?: string;
  /** Leave out `onChange` for a read-only readout. */
  onChange?: (value: string) => void;
}

function DemoText({
  label,
  hint,
  value,
  placeholder,
  stacked,
  disabled,
  describedBy,
  onChange,
}: DemoTextProps) {
  const id = useId();
  const descriptionIds = [hintIdFor(id, hint), describedBy].filter(Boolean).join(" ");
  return (
    <DemoControl label={label} hint={hint} htmlFor={id} stacked={stacked}>
      <Input
        id={id}
        size="sm"
        className={stacked ? "w-full" : "max-w-36"}
        readOnly={onChange ? undefined : true}
        disabled={disabled}
        value={value}
        placeholder={placeholder}
        aria-describedby={descriptionIds || undefined}
        onChange={(event) => onChange?.(event.target.value)}
      />
    </DemoControl>
  );
}

export { DemoText };
