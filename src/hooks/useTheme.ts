"use client";

import { useEffect, useState } from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "theme";
const EVENT = "themechange";

/** Read the theme currently applied to <html> (set by the no-flash script). */
export function getCurrentTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/** Apply, persist, and broadcast a theme change. */
export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* ignore storage failures (private mode, etc.) */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: theme }));
}

/**
 * Subscribe to the active theme. `mounted` is false until hydration completes,
 * so consumers can avoid rendering theme-dependent UI on the server.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTheme(getCurrentTheme());
    setMounted(true);
    const onChange = () => setTheme(getCurrentTheme());
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, []);

  // Read the live DOM theme (not React state) so rapid clicks stay correct
  // even before a re-render has propagated the latest value.
  const toggle = () => applyTheme(getCurrentTheme() === "dark" ? "light" : "dark");

  return { theme, toggle, mounted };
}
