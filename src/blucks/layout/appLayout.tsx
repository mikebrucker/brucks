"use client";

import type { ReactNode } from "react";
import { type Side, Sides } from "~/style/types";
import { cn } from "~/style/utils";
import { useBrucksLabels } from "~/ui/lib/labels";

interface AppLayoutProps {
  children: ReactNode;
  /** A sticky Header. `main` starts under its rounded corners, so the page scrolls on behind them. */
  header?: ReactNode;
  /** Below `main`, e.g. a sticky Footer. */
  footer?: ReactNode;
  /** The page's column in `main`, e.g. its side padding. */
  contentClassName?: string;
  sidebar?: ReactNode;
  sidebarSide?: Side;
}

/** The page frame, with `main` as the one scroller. The app's menu and other overlays render beside it. */
function AppLayout({
  children,
  header,
  footer,
  contentClassName,
  sidebar,
  sidebarSide = Sides.right,
}: AppLayoutProps) {
  const labels = useBrucksLabels();

  return (
    <div className="flex flex-col h-dvh items-center font-sans safe-area-y">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-skip-link focus:rounded-secondary focus:border focus:border-border focus:bg-card focus:px-3 focus:py-2 focus:text-foreground"
      >
        {labels.skipToContent}
      </a>
      {header}
      <div
        className={cn(
          "flex grow min-h-0 w-full transition-all -mt-(--inset-top) -mb-(--inset-bottom)",
          header ? "[--inset-top:var(--rounded-primary)]" : "[--inset-top:0px]",
          footer ? "[--inset-bottom:var(--rounded-primary)]" : "[--inset-bottom:0px]",
        )}
      >
        {sidebarSide === Sides.left ? sidebar : null}
        <main
          id="main"
          tabIndex={-1}
          className="flex flex-col items-center grow min-w-0 overflow-y-auto"
        >
          <div
            className={cn(
              "flex flex-col grow gap-4 max-w-5xl w-full pt-[calc(1rem+var(--inset-top))] pb-[calc(1rem+var(--inset-bottom))]",
              contentClassName,
            )}
          >
            {children}
          </div>
        </main>
        {sidebarSide === Sides.right ? sidebar : null}
      </div>
      {footer}
    </div>
  );
}

export { AppLayout };
