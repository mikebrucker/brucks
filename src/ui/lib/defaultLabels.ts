/**
 * The words the components speak for themselves - screen reader names and
 * announcements. brucks ships them in English and German: `BrucksProvider` picks
 * the language, and its `labels` replace single ones.
 *
 * Kept out of the "use client" provider module, so a Server Component reading the
 * defaults gets the object rather than a client reference.
 */
export type BrucksLabels = {
  close: string;
  dialog: string;
  /** Names the Drawer, and Header's action button. */
  menu: string;
  dragToReorder: string;
  reorderAnnouncement: (values: { item: string; position: number; total: number }) => string;
  /** Spoken before a toast's text. */
  notification: string;
  /** Names the toast region; Radix replaces `{hotkey}` with the key that focuses it. */
  notifications: string;
  /** How to sort with the keyboard, read when a drag handle is focused. */
  dragInstructions: string;
  /** Names ScrollToTopFab. */
  scrollToTop: string;
  /** AppLayout's skip link to `main`. */
  skipToContent: string;
  /** Loader's status, unless it gets a `label`. */
  loading: string;
};

export const defaultLabels: BrucksLabels = {
  close: "Close",
  dialog: "Dialog",
  menu: "Menu",
  dragToReorder: "Drag to reorder",
  reorderAnnouncement: ({ item, position, total }) =>
    `${item} moved to position ${position} of ${total}`,
  notification: "Notification",
  notifications: "Notifications ({hotkey})",
  dragInstructions:
    "To pick up an item, press Space or Enter. Move it with the arrow keys, press Space or Enter again to drop it, or Escape to cancel.",
  scrollToTop: "Scroll back to top",
  skipToContent: "Skip to content",
  loading: "Loading",
};

export const translations = {
  en: defaultLabels,
  de: {
    close: "Schließen",
    dialog: "Dialog",
    menu: "Menü",
    dragToReorder: "Zum Umsortieren ziehen",
    reorderAnnouncement: ({ item, position, total }) =>
      `${item} auf Position ${position} von ${total} verschoben`,
    notification: "Benachrichtigung",
    notifications: "Benachrichtigungen ({hotkey})",
    dragInstructions:
      "Drück die Leertaste oder Enter, um ein Element anzuheben. Beweg es mit den Pfeiltasten und drück die Leertaste oder Enter erneut, um es abzulegen, oder Escape, um abzubrechen.",
    scrollToTop: "Zurück nach oben scrollen",
    skipToContent: "Zum Inhalt springen",
    loading: "Wird geladen",
  },
} satisfies Record<string, BrucksLabels>;

export type BrucksLanguage = keyof typeof translations;
