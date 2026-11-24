"use client";

import { Switch } from "brucks/ui";
import { useId } from "react";
import { DemoControl, hintIdFor } from "@/components/modules/playground/demoControl";

interface DemoSwitchProps {
  label: string;
  hint?: string;
  checked: boolean;
  stacked?: boolean;
  disabled?: boolean;
  onCheckedChange: (checked: boolean) => void;
}

function DemoSwitch({ label, hint, checked, stacked, disabled, onCheckedChange }: DemoSwitchProps) {
  const id = useId();
  return (
    <DemoControl label={label} hint={hint} htmlFor={id} stacked={stacked}>
      <Switch
        id={id}
        checked={checked}
        disabled={disabled}
        onCheckedChange={onCheckedChange}
        aria-describedby={hintIdFor(id, hint)}
      />
    </DemoControl>
  );
}

export { DemoSwitch };
