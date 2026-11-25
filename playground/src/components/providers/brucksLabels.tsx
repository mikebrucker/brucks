"use client";

import { BrucksProvider } from "brucks/ui";
import type { ReactNode } from "react";
import { useLanguageStore } from "@/stores/useLanguageStore";

/** brucks's README wiring: the components' own labels in the app's language. */
export function BrucksLabels({ children }: { children: ReactNode }) {
  const language = useLanguageStore((state) => state.language);

  return <BrucksProvider language={language}>{children}</BrucksProvider>;
}
