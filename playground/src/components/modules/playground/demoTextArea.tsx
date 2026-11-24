"use client";

import { Textarea } from "brucks/ui";
import { useId } from "react";
import { DemoControl, hintIdFor } from "@/components/modules/playground/demoControl";

interface DemoTextAreaProps {
  label: string;
  hint?: string;
  value: string;
  stacked?: boolean;
  rows?: number;
  /** Leave out `onChange` for a read-only readout. */
  onChange?: (value: string) => void;
}

function DemoTextArea({ label, hint, value, stacked, rows = 3, onChange }: DemoTextAreaProps) {
  const id = useId();
  return (
    <DemoControl label={label} hint={hint} htmlFor={id} stacked={stacked}>
      <Textarea
        id={id}
        size="xs"
        className={stacked ? "w-full" : "max-w-36"}
        rows={rows}
        readOnly={onChange ? undefined : true}
        value={value}
        aria-describedby={hintIdFor(id, hint)}
        onChange={(event) => onChange?.(event.target.value)}
      />
    </DemoControl>
  );
}

export { DemoTextArea };
