import {
  type Accent,
  applyAccent,
  applyHighContrast,
  applyMenuSide,
  applyRounded,
  applyTheme,
  applyZoom,
  defaultStyle,
  type ResolvedTheme,
  type RoundedCorner,
  RoundedTargets,
  type Side,
  type StyleSettings,
  type Theme,
  Themes,
} from "brucks/style";
import { createHmrStore } from "@/stores/createHmrStore";

type StyleState = StyleSettings & {
  ready: boolean;
  /** What `theme` renders as, with `Themes.system` swapped for the OS color scheme. */
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setAccent: (accent: Accent) => void;
  setRoundedPrimary: (roundedPrimary: RoundedCorner) => void;
  setRoundedSecondary: (roundedSecondary: RoundedCorner) => void;
  setMenuSide: (menuSide: Side) => void;
  setZoom: (zoom: number) => void;
  setHighContrast: (highContrast: boolean) => void;
};

export const useStyleStore = createHmrStore<StyleState>(
  "style",
  [
    "theme",
    "resolvedTheme",
    "accent",
    "roundedPrimary",
    "roundedSecondary",
    "menuSide",
    "zoom",
    "ready",
    "highContrast",
  ],
  (set, get) => ({
    ...defaultStyle,
    resolvedTheme: Themes.light,
    ready: false,
    setTheme: (theme) => set({ theme, resolvedTheme: applyTheme(theme) }),
    toggleTheme: () => {
      get().setTheme(get().resolvedTheme === Themes.dark ? Themes.light : Themes.dark);
    },
    setAccent: (accent) => {
      applyAccent(accent);
      set({ accent });
    },
    setRoundedPrimary: (roundedPrimary) => {
      applyRounded(RoundedTargets.primary, roundedPrimary);
      set({ roundedPrimary });
    },
    setRoundedSecondary: (roundedSecondary) => {
      applyRounded(RoundedTargets.secondary, roundedSecondary);
      set({ roundedSecondary });
    },
    setMenuSide: (menuSide) => {
      applyMenuSide(menuSide);
      set({ menuSide });
    },
    setZoom: (zoom) => set({ zoom: applyZoom(zoom) }),
    setHighContrast: (highContrast) => {
      applyHighContrast(highContrast);
      set({ highContrast });
    },
  }),
);
