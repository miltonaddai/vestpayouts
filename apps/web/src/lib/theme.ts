export const THEME_STORAGE_KEY = "vestpayouts-theme";

export const THEME_INIT_SCRIPT =
  '(function(){try{var t=localStorage.getItem("' +
  THEME_STORAGE_KEY +
  '");if(t==="dark")document.documentElement.classList.add("dark");else document.documentElement.classList.remove("dark");}catch(e){}})();';

export type ThemeName = "light" | "dark";

export function readStoredTheme(): ThemeName | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    if (value === "dark" || value === "light") return value;
  } catch {
    /* private mode */
  }
  return null;
}

/** Sets the theme on the page. Only a visitor's own toggle should pass `remember`. */
export function applyTheme(theme: ThemeName, remember = true) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  if (remember) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      /* private mode */
    }
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#0e1012" : "#ffffff");
}
