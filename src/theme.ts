import type { ThemeMode } from "./types/electrical";

export const THEME_STORAGE_KEY = "electrical-calculation-theme";

const isThemeMode = (value: string | null): value is ThemeMode =>
  value === "light" || value === "dark";

export const getInitialTheme = (): ThemeMode => {
  if (typeof window === "undefined") {
    return "light";
  }

  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

    if (isThemeMode(storedTheme)) {
      return storedTheme;
    }
  } catch {
    // Fall through to the OS preference when storage cannot be read.
  }

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export const applyTheme = (theme: ThemeMode): void => {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.dataset.theme = theme;
};

export const getNextTheme = (theme: ThemeMode): ThemeMode =>
  theme === "light" ? "dark" : "light";
