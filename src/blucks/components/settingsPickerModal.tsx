"use client";

import type { ReactNode } from "react";
import { cn } from "~/style/utils";
import { Modal } from "~/ui/components/modal";

interface SettingsPickerModalProps {
  open: boolean;
  /** Names the dialog; without it brucks falls back to the generic "Dialog". */
  title: string;
  onClose: () => void;
  gridClassName: string;
  children: ReactNode;
}

function SettingsPickerModal({
  open,
  title,
  onClose,
  gridClassName,
  children,
}: SettingsPickerModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      showClose
      className="max-w-2xl mx-4 max-h-[80dvh] w-full rounded-primary overflow-y-auto bg-background border border-border"
    >
      <div className="px-4 pb-4">
        <div className={cn("grid gap-2", gridClassName)}>{children}</div>
      </div>
    </Modal>
  );
}

export { SettingsPickerModal };
