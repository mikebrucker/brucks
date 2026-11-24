"use client";

import { Dialog } from "radix-ui";
import type { ReactNode } from "react";
import { type Side, Sides } from "~/style/types";
import { cn } from "~/style/utils";
import { useCloseOnBack } from "~/ui/hooks/useCloseOnBack";
import { useReturnFocus } from "~/ui/hooks/useReturnFocus";
import { useBrucksLabels } from "~/ui/lib/labels";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  children?: ReactNode;
  side?: Side;
  classNames?: string;
  /** Screen reader name; the "menu" label if left out */
  title?: string;
}

function Drawer({
  open,
  onClose,
  children,
  side = Sides.right,
  classNames,
  title,
}: DrawerProps) {
  const labels = useBrucksLabels();
  useCloseOnBack(open, onClose);
  const returnFocus = useReturnFocus();
  const slideIn =
    side === Sides.right
      ? "data-[state=open]:animate-drawer-slide-in-right"
      : "data-[state=open]:animate-drawer-slide-in-left";
  const slideOut =
    side === Sides.right
      ? "data-[state=closed]:animate-drawer-slide-out-right"
      : "data-[state=closed]:animate-drawer-slide-out-left";
  return (
    <Dialog.Root open={open} onOpenChange={(o) => (!o ? onClose() : undefined)}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-dialog bg-black/50 data-[state=open]:animate-drawer-fade-in data-[state=closed]:animate-drawer-fade-out" />
        <Dialog.Content
          {...returnFocus}
          aria-describedby={undefined}
          className={cn(
            "fixed top-0 z-dialog h-full w-9/10 max-w-90 safe-area-y bg-background",
            side === Sides.right ? "right-0" : "left-0",
            slideIn,
            slideOut,
            classNames,
          )}
        >
          <Dialog.Title className="sr-only">{title ?? labels.menu}</Dialog.Title>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export { Drawer };
