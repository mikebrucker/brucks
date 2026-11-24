"use client";

import type * as React from "react";
import { type Side, Sides } from "~/style/types";
import { cn } from "~/style/utils";

interface HeaderProps extends Omit<React.ComponentProps<"header">, "title"> {
  /** The site's name or the page's, cut short with an ellipsis. Can hold the app's link home. */
  title: React.ReactNode;
  /** Makes the title the page's `h1`, for a header that names the page. */
  heading?: boolean;
  /** For the app's display font. */
  titleClassName?: string;
  /** Before the title, e.g. a back link. */
  leading?: React.ReactNode;
  /** At the end on `actionSide`, e.g. the button that opens the menu. */
  primaryActionButton?: React.ReactNode;
  /** At the end opposite `actionSide`. */
  secondaryActionButton?: React.ReactNode;
  /** Match it to the menu drawer's side. */
  actionSide?: Side;
  sticky?: boolean;
}

/** The bar on top of the page. `children` sit at the right end, before a right-side action, e.g. a nav. */
function Header({
  className,
  title,
  heading = false,
  titleClassName,
  leading,
  primaryActionButton,
  secondaryActionButton,
  actionSide = Sides.right,
  sticky = false,
  children,
  ...props
}: HeaderProps) {
  const Title = heading ? "h1" : "span";

  return (
    <header
      className={cn(
        "w-full bg-card px-4 py-3 border-b border-border rounded-b-primary flex items-center justify-between gap-2 shadow-[0_5px_6px_-1px_rgb(0_0_0/0.25),0_3px_4px_-2px_rgb(0_0_0/0.15)] dark:shadow-[0_5px_6px_-1px_rgb(0_0_0/0.35),0_3px_4px_-2px_rgb(0_0_0/0.22)]",
        sticky ? "sticky top-0 z-header" : null,
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-2 min-w-0">
        {actionSide === Sides.left ? primaryActionButton : secondaryActionButton}
        {leading}
        <Title
          className={cn(
            // min-w-0: overflow-clip doesn't drop a flex item's automatic minimum width, so it would never shrink to its ellipsis.
            "block min-w-0 overflow-clip [overflow-clip-margin:12px] text-ellipsis whitespace-nowrap font-semibold text-xl sm:text-3xl md:text-4xl tracking-widest text-shadow-lg text-shadow-theme-600 dark:text-shadow-theme-400 hc:text-shadow-none transition-[font-size] duration-1000",
            titleClassName,
          )}
        >
          {title}
        </Title>
      </div>
      <div className="flex items-center gap-0.5">
        {children}
        {actionSide === Sides.right ? primaryActionButton : secondaryActionButton}
      </div>
    </header>
  );
}

export { Header };
