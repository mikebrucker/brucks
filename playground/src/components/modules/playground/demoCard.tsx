"use client";

import { cn } from "brucks/style";
import { Button } from "brucks/ui";
import { type ReactNode, use, useId } from "react";
import { useTranslation } from "react-i18next";
import { DemoCode } from "@/components/modules/playground/demoCode";
import { DemoResetContext } from "@/components/modules/playground/demoSlot";

interface DemoCardProps {
  name: string;
  description: string;
  /** The preview as code, with the props it currently renders with: see `jsxCode.ts`. */
  code: string;
  controls?: ReactNode;
  children: ReactNode;
  previewClassName?: string;
}

function DemoCard({
  name,
  description,
  code,
  controls,
  children,
  previewClassName,
}: DemoCardProps) {
  const { t } = useTranslation();
  const titleId = useId();
  const reset = use(DemoResetContext);

  return (
    <section
      aria-labelledby={titleId}
      className="flex flex-col gap-3 rounded-primary bg-card border border-border p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 id={titleId} className="text-lg font-semibold font-mono text-foreground">
            {name}
          </h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        {reset ? (
          <Button type="button" variant="outline" size="sm" onClick={reset}>
            {t(($) => $.playground.card.reset)}
          </Button>
        ) : null}
      </div>
      <div className={cn("grid grid-cols-1 gap-3", controls ? "md:grid-cols-2" : null)}>
        <div className="flex min-w-0 flex-col gap-1.5">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {t(($) => $.playground.preview)}
          </p>
          <div
            className={cn(
              // The page background, not bg-muted: Slider, Progress and Tabs draw their tracks in bg-muted.
              // overflow-x-auto (with the column's min-w-0): an over-long nowrap label scrolls in here instead of
              // widening the page. justify-center-safe starts it at the left edge then, so all of it is reachable.
              "flex flex-1 min-h-32 items-start justify-center-safe overflow-x-auto rounded-secondary bg-background p-4",
              previewClassName,
            )}
          >
            {children}
          </div>
        </div>
        {controls ? (
          <div className="flex flex-col gap-1.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {t(($) => $.playground.props)}
            </p>
            <div className="flex flex-1 flex-col gap-2 rounded-secondary bg-muted p-3">
              {controls}
            </div>
          </div>
        ) : null}
      </div>
      <DemoCode code={code} />
    </section>
  );
}

export { DemoCard };
