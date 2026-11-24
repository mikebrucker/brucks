"use client";

import { Cancel01Icon, ReplyAllIcon, ReplyIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Dialog } from "radix-ui";
import { createContext, type ReactNode, useContext } from "react";
import { cn } from "~/style/utils";
import { Button } from "~/ui/components/button";
import { useCloseOnBack } from "~/ui/hooks/useCloseOnBack";
import { useReturnFocus } from "~/ui/hooks/useReturnFocus";
import { useBrucksLabels } from "~/ui/lib/labels";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  /** Applied to the overlay, e.g. `overflow-y-auto` for a modal that can outgrow the screen. */
  overlayClassName?: string;
  showClose?: boolean;
  title?: string;
}

/** Open modals around this point of the tree: 1 inside a modal, 2 inside one opened from it. */
const ModalDepthContext = createContext(0);

/** The first modal closes with an X; the second steps back with an upside-down arrow, deeper ones a stack. */
const closeIcon = (depth: number) => {
  if (depth > 2) return ReplyAllIcon;
  if (depth > 1) return ReplyIcon;
  return Cancel01Icon;
};

/** Close icon for a custom close button inside a modal's content. */
function useModalCloseIcon() {
  return closeIcon(useContext(ModalDepthContext));
}

function Modal({
  open,
  onClose,
  children,
  className,
  overlayClassName,
  showClose,
  title,
}: ModalProps) {
  const labels = useBrucksLabels();
  const depth = useContext(ModalDepthContext) + 1;
  useCloseOnBack(open, onClose);
  const returnFocus = useReturnFocus();

  return (
    <Dialog.Root open={open} onOpenChange={(next) => (!next ? onClose() : undefined)}>
      <Dialog.Portal>
        <Dialog.Overlay
          className={cn(
            "fixed inset-0 z-dialog flex items-center justify-center bg-black/75",
            overlayClassName,
          )}
        >
          <Dialog.Content
            {...returnFocus}
            aria-describedby={undefined}
            className={cn("relative overflow-hidden", className)}
          >
            <Dialog.Title className="sr-only">{title ?? labels.dialog}</Dialog.Title>
            {showClose ? (
              <div className="flex justify-end px-4 pt-2 pb-2">
                <Dialog.Close asChild>
                  <Button type="button" variant="outline" size="icon-sm" aria-label={labels.close}>
                    <HugeiconsIcon icon={closeIcon(depth)} />
                  </Button>
                </Dialog.Close>
              </div>
            ) : null}
            <ModalDepthContext.Provider value={depth}>{children}</ModalDepthContext.Provider>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export { Modal, useModalCloseIcon };
