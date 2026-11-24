"use client";

import { useRef } from "react";

/**
 * Hands focus back to whatever opened the dialog. Radix only does that for its own Trigger, and the
 * controlled brucks dialogs have none, so without this focus drops to <body> on close.
 * Spread the result on the dialog's Content.
 */
export function useReturnFocus() {
  const opener = useRef<HTMLElement | null>(null);

  return {
    onOpenAutoFocus: () => {
      opener.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
    },
    onCloseAutoFocus: (event: Event) => {
      event.preventDefault();
      opener.current?.focus();
    },
  };
}
