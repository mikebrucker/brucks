"use client";

import { createContext, type ReactNode, useContext } from "react";
import {
  type BrucksLabels,
  type BrucksLanguage,
  defaultLabels,
  translations,
} from "~/ui/lib/defaultLabels";

const LabelsContext = createContext<BrucksLabels>(defaultLabels);

type BrucksProviderProps = {
  /** The language of brucks's own labels; English if left out. */
  language?: BrucksLanguage;
  /** Any label left out comes from `language`. */
  labels?: Partial<BrucksLabels>;
  children: ReactNode;
};

export function BrucksProvider({ language = "en", labels, children }: BrucksProviderProps) {
  return (
    <LabelsContext.Provider value={{ ...translations[language], ...labels }}>
      {children}
    </LabelsContext.Provider>
  );
}

export function useBrucksLabels() {
  return useContext(LabelsContext);
}
