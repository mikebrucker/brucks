"use client";

import { darkSchemeQuery, readStoredStyle, Themes } from "brucks/style";
import { useEffect } from "react";
import { useStyleStore } from "@/stores/useStyleStore";

export function StyleInit() {
  const theme = useStyleStore((s) => s.theme);
  const setTheme = useStyleStore((s) => s.setTheme);
  const setAccent = useStyleStore((s) => s.setAccent);
  const setRoundedPrimary = useStyleStore((s) => s.setRoundedPrimary);
  const setRoundedSecondary = useStyleStore((s) => s.setRoundedSecondary);
  const setMenuSide = useStyleStore((s) => s.setMenuSide);
  const setZoom = useStyleStore((s) => s.setZoom);
  const setHighContrast = useStyleStore((s) => s.setHighContrast);

  useEffect(() => {
    const stored = readStoredStyle();
    setTheme(stored.theme);
    setAccent(stored.accent);
    setRoundedPrimary(stored.roundedPrimary);
    setRoundedSecondary(stored.roundedSecondary);
    setMenuSide(stored.menuSide);
    setZoom(stored.zoom);
    setHighContrast(stored.highContrast);

    useStyleStore.setState({ ready: true });
  }, [
    setTheme,
    setAccent,
    setRoundedPrimary,
    setRoundedSecondary,
    setMenuSide,
    setZoom,
    setHighContrast,
  ]);

  useEffect(() => {
    if (theme !== Themes.system) return;
    const media = window.matchMedia(darkSchemeQuery);
    const followSystem = () => setTheme(Themes.system);
    media.addEventListener("change", followSystem);
    return () => media.removeEventListener("change", followSystem);
  }, [theme, setTheme]);

  return null;
}
