"use client";

import { Input } from "brucks/ui";
import { useId, useState } from "react";
import { DemoControl, hintIdFor } from "@/components/modules/playground/demoControl";

interface DemoNumberProps {
  label: string;
  hint?: string;
  value: number;
  onChange: (value: number) => void;
  stacked?: boolean;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}

/**
 * Keeps what is typed as a draft and only hands finite, in-range numbers to `onChange`, so an
 * emptied field or a half-typed "-" never reaches the demo as 0. Blur clamps the draft into range.
 */
function DemoNumber({
  label,
  hint,
  value,
  onChange,
  stacked,
  min,
  max,
  step,
  disabled,
}: DemoNumberProps) {
  const id = useId();
  const [draft, setDraft] = useState(String(value));
  const [synced, setSynced] = useState(value);

  // The value changed from outside (reset, or a demo clamping it): show it.
  if (synced !== value) {
    setSynced(value);
    setDraft(String(value));
  }

  const commit = (next: number) => {
    setSynced(next);
    if (next !== value) onChange(next);
  };

  return (
    <DemoControl label={label} hint={hint} htmlFor={id} stacked={stacked}>
      <Input
        id={id}
        type="number"
        size="sm"
        className={stacked ? "w-full" : "max-w-36"}
        value={draft}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        aria-describedby={hintIdFor(id, hint)}
        onChange={(event) => {
          const text = event.target.value;
          const next = Number(text);
          setDraft(text);
          const inRange = (min === undefined || next >= min) && (max === undefined || next <= max);
          if (text !== "" && Number.isFinite(next) && inRange) commit(next);
        }}
        onBlur={() => {
          const next = Number(draft);
          const clamped =
            draft !== "" && Number.isFinite(next)
              ? Math.min(max ?? next, Math.max(min ?? next, next))
              : value;
          setDraft(String(clamped));
          commit(clamped);
        }}
      />
    </DemoControl>
  );
}

export { DemoNumber };
