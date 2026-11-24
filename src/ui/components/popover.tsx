"use client";

import { Close } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { type ReactNode, useId, useState } from "react";
import { cn } from "~/style/utils";
import { useCloseOnBack } from "~/ui/hooks/useCloseOnBack";
import { useBrucksLabels } from "~/ui/lib/labels";

type PopoverProps = {
  trigger: ReactNode;
  children: ReactNode;
  className?: string;
  title?: string;
  /** Applied to the title, e.g. a display font. */
  titleClassName?: string;
  useCloseButton?: boolean;
};

function Popover({
  trigger,
  children,
  className,
  title,
  titleClassName,
  useCloseButton,
}: PopoverProps) {
  const labels = useBrucksLabels();
  // Held here rather than left to Radix, so the back button can close it too.
  const [open, setOpen] = useState(false);
  useCloseOnBack(open, () => setOpen(false));
  const titleId = useId();
  return (
    <PopoverPrimitive.Root modal open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger asChild>{trigger}</PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <div className="fixed inset-0 z-popover-backdrop bg-black/25" />
      </PopoverPrimitive.Portal>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          sideOffset={8}
          align="end"
          // A dialog needs a name: the title when there is one.
          aria-labelledby={title ? titleId : undefined}
          aria-label={title ? undefined : labels.dialog}
          className={cn(
            "relative z-popover rounded-primary border border-border bg-popover text-popover-foreground shadow-[0_0_8px_2px_rgba(0,0,0,0.4),0_4px_6px_-2px_rgba(0,0,0,0.4)] dark:shadow-[0_0_8px_2px_rgba(0,0,0,0.75),0_4px_6px_-2px_rgba(0,0,0,0.75)] outline-none",
            className,
          )}
        >
          {useCloseButton || title ? (
            <div className="flex justify-end w-full items-center">
              <p id={titleId} className={cn("text-xl px-2 grow", titleClassName)}>
                {title}
              </p>
              <PopoverPrimitive.Close
                className="cursor-pointer rounded-secondary p-2 hover:bg-accent"
                aria-label={labels.close}
              >
                <HugeiconsIcon icon={Close} className="size-5" />
              </PopoverPrimitive.Close>
            </div>
          ) : null}
          {children}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

/** Closes the surrounding popover; wrap an interactive child with `asChild`. */
const PopoverClose = PopoverPrimitive.Close;

export { Popover, PopoverClose };
