import type * as React from "react";
import { cn } from "~/style/utils";

interface FooterProps extends React.ComponentProps<"footer"> {
  sticky?: boolean;
}

/** The bar at the end of the page. Its text takes the app's display font from `className`. */
function Footer({ className, sticky = false, children, ...props }: FooterProps) {
  return (
    <footer
      data-slot="footer"
      className={cn(
        "flex w-full items-center justify-around bg-card border-t rounded-t-primary px-4 py-2 shadow-[0_-5px_6px_-1px_rgb(0_0_0/0.25),0_-3px_4px_-2px_rgb(0_0_0/0.15)] dark:shadow-[0_-5px_6px_-1px_rgb(0_0_0/0.35),0_-3px_4px_-2px_rgb(0_0_0/0.22)]",
        sticky ? "sticky bottom-0 z-sticky" : null,
        className,
      )}
      {...props}
    >
      <div className="flex text-base sm:text-lg tracking-widest text-shadow-md text-shadow-theme-600 dark:text-shadow-theme-400 hc:text-shadow-none transition-all">
        <span>{children}</span>
      </div>
    </footer>
  );
}

export { Footer };
