export type ThemePreference = "light" | "system" | "dark";

export const THEME_STORAGE_KEY = "quark-theme";

const VALID_THEMES: readonly ThemePreference[] = ["light", "system", "dark"];

export function isThemePreference(value: unknown): value is ThemePreference {
  return typeof value === "string" && (VALID_THEMES as readonly string[]).includes(value);
}

/** Reads the saved preference from localStorage, falling back to "system". */
export function readThemePreference(): ThemePreference {
  if (typeof window === "undefined") return "system";
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemePreference(stored) ? stored : "system";
  } catch {
    return "system";
  }
}

/**
 * Applies the preference to `<html data-theme="...">` and persists it locally.
 * "system" clears the attribute and storage entry so OS `prefers-color-scheme`
 * drives the tokens.
 */
export function applyThemePreference(theme: ThemePreference): void {
  if (typeof document !== "undefined") {
    if (theme === "system") {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = theme;
    }
  }
  if (typeof window !== "undefined") {
    try {
      if (theme === "system") {
        window.localStorage.removeItem(THEME_STORAGE_KEY);
      } else {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme);
      }
    } catch {
      // Ignore storage errors (e.g. restricted private browsing contexts).
    }
  }
}

export function nextThemePreference(current: ThemePreference): ThemePreference {
  const index = VALID_THEMES.indexOf(current);
  return VALID_THEMES[(index + 1) % VALID_THEMES.length] ?? "system";
}
