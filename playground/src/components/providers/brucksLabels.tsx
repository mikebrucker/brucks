"use client";

import { BrucksProvider } from "brucks/ui";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

/** brucks's README mapping: the components' own aria labels, translated by the app. */
export function BrucksLabels({ children }: { children: ReactNode }) {
  const { t } = useTranslation();

  return (
    <BrucksProvider
      labels={{
        close: t(($) => $.ariaLabels.close),
        dialog: t(($) => $.ariaLabels.dialog),
        menu: t(($) => $.ariaLabels.menu),
        dragToReorder: t(($) => $.ariaLabels.drag_to_reorder),
        reorderAnnouncement: (values) => t(($) => $.ariaLabels.reorder_announcement, values),
        notification: t(($) => $.ariaLabels.notification),
        notifications: t(($) => $.ariaLabels.notifications),
        dragInstructions: t(($) => $.ariaLabels.drag_instructions),
        scrollToTop: t(($) => $.ariaLabels.scroll_to_top),
        skipToContent: t(($) => $.ariaLabels.skip_to_content),
      }}
    >
      {children}
    </BrucksProvider>
  );
}
