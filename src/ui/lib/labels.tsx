"use client";

import { createContext, type ReactNode, useContext } from "react";
import { type BrucksLabels, defaultLabels } from "~/ui/lib/defaultLabels";

const LabelsContext = createContext<BrucksLabels>(defaultLabels);

type BrucksProviderProps = {
  /** Any label left out falls back to the English default. */
  labels?: Partial<BrucksLabels>;
  children: ReactNode;
};

export function BrucksProvider({ labels, children }: BrucksProviderProps) {
  return (
    <LabelsContext.Provider value={{ ...defaultLabels, ...labels }}>
      {children}
    </LabelsContext.Provider>
  );
}

export function useBrucksLabels() {
  return useContext(LabelsContext);
}
