export type ThemeMode = "dark" | "light";

/**
 * Storage key aligned with Reliablz Brand System Hub (brand.reliablzz.com).
 * Dark mode is always the default unless the user explicitly selected "light".
 */
export const RELIABLZ_THEME_STORAGE_KEY = "reliablz-brand-hub-theme";
export const DEFAULT_THEME: ThemeMode = "dark";

export function resolveStoredTheme(raw: string | null | undefined): ThemeMode {
  return raw === "light" ? "light" : DEFAULT_THEME;
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === "dark" ? "light" : "dark";
}

/**
 * Inline script executed in <head> before React hydration to prevent
 * light/dark flash while keeping Dark Mode as the guaranteed default.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var k='${RELIABLZ_THEME_STORAGE_KEY}';var s=window.localStorage.getItem(k);var t=s==='light'?'light':'dark';var d=document.documentElement;if(t==='dark'){d.classList.add('dark');}else{d.classList.remove('dark');}d.setAttribute('data-theme',t);}catch(e){document.documentElement.classList.add('dark');document.documentElement.setAttribute('data-theme','dark');}})();`;
