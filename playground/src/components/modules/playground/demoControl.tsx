import { cn } from "brucks/style";
import type { ReactNode } from "react";

/** The id a control's hint gets, for the control's `aria-describedby`. */
export const hintIdFor = (id: string, hint?: string) => (hint ? `${id}-hint` : undefined);

interface DemoControlProps {
  /** On the whole control, label included, for a field elsewhere that it describes. */
  id?: string;
  label: string;
  hint?: string;
  htmlFor?: string;
  stacked?: boolean;
  children: ReactNode;
}

function DemoControl({ id, label, hint, htmlFor, stacked, children }: DemoControlProps) {
  const labelClassName = "text-sm font-medium font-mono text-foreground";
  return (
    <div
      id={id}
      className={cn(
        "flex gap-3 min-h-9",
        stacked ? "flex-col items-stretch gap-1.5" : "items-center justify-between",
      )}
    >
      <div className="flex flex-col">
        {htmlFor ? (
          <label htmlFor={htmlFor} className={labelClassName}>
            {label}
          </label>
        ) : (
          <p className={labelClassName}>{label}</p>
        )}
        {hint ? (
          <p
            id={htmlFor ? hintIdFor(htmlFor, hint) : undefined}
            className="text-xs text-muted-foreground"
          >
            {hint}
          </p>
        ) : null}
      </div>
      {children}
    </div>
  );
}

export { DemoControl };
