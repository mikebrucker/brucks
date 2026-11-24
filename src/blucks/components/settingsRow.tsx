import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import type { ReactNode } from "react";

interface SettingsRowProps {
  label: string;
  value: string;
  icon?: IconSvgElement;
  stacked?: boolean;
  action?: ReactNode;
  children: ReactNode;
}

function SettingsRow({ label, value, icon, stacked, action, children }: SettingsRowProps) {
  const text = (
    <div className="flex items-center gap-3">
      {icon ? <HugeiconsIcon icon={icon} className="size-6 text-theme-600" /> : null}
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-sm font-medium text-muted-foreground">{value}</p>
      </div>
    </div>
  );

  return stacked ? (
    <div className="flex flex-col gap-3 px-4">
      <div className="flex items-center justify-between gap-4">
        {text}
        {action}
      </div>
      {children}
    </div>
  ) : (
    <div className="flex items-center justify-between gap-4 px-4">
      {text}
      {children}
    </div>
  );
}

export { SettingsRow };
