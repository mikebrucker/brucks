"use client";

import { useEffect, useEffectEvent } from "react";

/**
 * How to close each overlay open right now, in the order they opened - so the last
 * is the one on top, and the one back takes away first.
 */
const openOverlays: Array<() => void> = [];

/** Closes the overlay on top, where one is open, and says whether one was. */
export function closeTopmost() {
  const close = openOverlays.at(-1);
  close?.();
  return close !== undefined;
}

/**
 * Puts an overlay in the Android back button's way for as long as it is open, so
 * back closes it rather than leaving the page under it.
 */
export function useCloseOnBack(open: boolean, onClose: () => void) {
  const close = useEffectEvent(onClose);

  useEffect(() => {
    if (!open) return;

    openOverlays.push(close);
    return () => {
      openOverlays.splice(openOverlays.indexOf(close), 1);
    };
  }, [open]);
}
