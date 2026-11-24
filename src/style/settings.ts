import { type Side, Sides, sides } from "~/style/types";

/**
 * The style settings the apps share: the options, their defaults, the writers
 * that put a choice on <html> (where theme.css reads it) and the reader for the
 * stored choices. Each setting is stored under its own localStorage key.
 */

export const Themes = {
  light: "light",
  dark: "dark",
  system: "system",
} as const;
export type Theme = keyof typeof Themes;
export type ResolvedTheme = Exclude<Theme, typeof Themes.system>;
const themes: Array<Theme> = Object.values(Themes);

export const Accents = {
  red: "red",
  orange: "orange",
  amber: "amber",
  yellow: "yellow",
  lime: "lime",
  green: "green",
  emerald: "emerald",
  teal: "teal",
  cyan: "cyan",
  sky: "sky",
  blue: "blue",
  indigo: "indigo",
  violet: "violet",
  purple: "purple",
  fuchsia: "fuchsia",
  pink: "pink",
  rose: "rose",
  slate: "slate",
  gray: "gray",
  zinc: "zinc",
  neutral: "neutral",
  stone: "stone",
  mauve: "mauve",
  olive: "olive",
  mist: "mist",
  taupe: "taupe",
  eagle: "eagle",
  kelly: "kelly",
  flyer: "flyer",
  phantom: "phantom",
  phillie: "phillie",
  maroon: "maroon",
  sixer: "sixer",
} as const;
export type Accent = keyof typeof Accents;
export const accents: Array<Accent> = Object.values(Accents);

export const RoundedTargets = {
  primary: "primary",
  secondary: "secondary",
} as const;
export type RoundedTarget = keyof typeof RoundedTargets;

export const RoundedCorners = {
  none: "none",
  xs: "xs",
  sm: "sm",
  md: "md",
  lg: "lg",
  xl: "xl",
  "2xl": "2xl",
  "3xl": "3xl",
  "4xl": "4xl",
} as const;
export type RoundedCorner = keyof typeof RoundedCorners;
export const roundedCorners: Array<RoundedCorner> = Object.values(RoundedCorners);

/**
 * Maps a `RoundedCorner` token to the Tailwind radius theme variable it resolves
 * to. `none` has no theme variable: `rounded-none` is a hardcoded zero radius.
 */
export const roundedCornerVars: Record<RoundedCorner, string> = {
  none: "0",
  xs: "var(--radius-xs)",
  sm: "var(--radius-sm)",
  md: "var(--radius-md)",
  lg: "var(--radius-lg)",
  xl: "var(--radius-xl)",
  "2xl": "var(--radius-2xl)",
  "3xl": "var(--radius-3xl)",
  "4xl": "var(--radius-4xl)",
};

/** Root font size in px, written to `--zoom` on <html>. Every rem based size scales with it. */
export const Zooms = {
  min: 12,
  max: 20,
  default: 16,
} as const;

const clampZoom = (value: number) =>
  Number.isFinite(value)
    ? Math.min(Zooms.max, Math.max(Zooms.min, Math.round(value)))
    : Zooms.default;

/** OS color scheme query, followed while the theme is `Themes.system`. */
export const darkSchemeQuery = "(prefers-color-scheme: dark)";

export type StyleSettings = {
  theme: Theme;
  accent: Accent;
  roundedPrimary: RoundedCorner;
  roundedSecondary: RoundedCorner;
  menuSide: Side;
  zoom: number;
  highContrast: boolean;
};

export const defaultStyle: StyleSettings = {
  theme: Themes.system,
  accent: Accents.emerald,
  roundedPrimary: RoundedCorners.lg,
  roundedSecondary: RoundedCorners.md,
  menuSide: Sides.right,
  zoom: Zooms.default,
  highContrast: false,
};

/** Puts `dark` or `light` on <html>, stores the choice and returns what `system` resolved to. */
export function applyTheme(theme: Theme): ResolvedTheme {
  let resolved: ResolvedTheme = Themes.light;
  if (theme !== Themes.system) resolved = theme;
  else if (window.matchMedia(darkSchemeQuery).matches) resolved = Themes.dark;
  document.documentElement.classList.toggle("dark", resolved === Themes.dark);
  document.documentElement.classList.toggle("light", resolved === Themes.light);
  localStorage.setItem("theme", theme);
  return resolved;
}

export function applyAccent(accent: Accent) {
  document.documentElement.dataset.accent = accent;
  localStorage.setItem("accent", accent);
}

export function applyRounded(target: RoundedTarget, corner: RoundedCorner) {
  document.documentElement.style.setProperty(`--rounded-${target}`, roundedCornerVars[corner]);
  localStorage.setItem(`rounded-${target}`, corner);
}

/** Clamps to `Zooms` and rounds (a non-number gets the default), writes `--zoom`, stores it and returns the value it applied. */
export function applyZoom(zoom: number): number {
  const applied = clampZoom(zoom);
  document.documentElement.style.setProperty("--zoom", `${applied}px`);
  localStorage.setItem("zoom", String(applied));
  return applied;
}

export function applyHighContrast(highContrast: boolean) {
  document.documentElement.classList.toggle("high-contrast", highContrast);
  localStorage.setItem("high-contrast", String(highContrast));
}

/** Only stored: the app's menu reads the side from its own state. */
export function applyMenuSide(menuSide: Side) {
  localStorage.setItem("menu-side", menuSide);
}

const isOneOf = <TValue extends string>(
  values: Array<TValue>,
  value: string | null,
): value is TValue => values.some((option) => option === value);

/**
 * The stored settings, as the writers above left them. A missing or invalid value
 * falls back to `defaultStyle`; high contrast falls back to the OS preference.
 */
export function readStoredStyle(): StyleSettings {
  const theme = localStorage.getItem("theme");
  const accent = localStorage.getItem("accent");
  const roundedPrimary = localStorage.getItem("rounded-primary");
  const roundedSecondary = localStorage.getItem("rounded-secondary");
  const menuSide = localStorage.getItem("menu-side");
  const highContrast = localStorage.getItem("high-contrast");

  return {
    theme: isOneOf(themes, theme) ? theme : defaultStyle.theme,
    accent: isOneOf(accents, accent) ? accent : defaultStyle.accent,
    roundedPrimary: isOneOf(roundedCorners, roundedPrimary)
      ? roundedPrimary
      : defaultStyle.roundedPrimary,
    roundedSecondary: isOneOf(roundedCorners, roundedSecondary)
      ? roundedSecondary
      : defaultStyle.roundedSecondary,
    menuSide: isOneOf(sides, menuSide) ? menuSide : defaultStyle.menuSide,
    zoom: clampZoom(Number(localStorage.getItem("zoom") || Zooms.default)),
    highContrast:
      highContrast === "true" ||
      (highContrast !== "false" && window.matchMedia("(prefers-contrast: more)").matches),
  };
}
