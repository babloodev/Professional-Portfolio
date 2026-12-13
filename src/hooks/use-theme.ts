import { useSyncExternalStore } from "react";

type Theme = "dark" | "light";

const listeners = new Set<() => void>();

function readTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function initialTheme(): Theme {
  const stored = localStorage.getItem("theme");
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/**
 * Switch the theme in the same task as the tap. Colour transitions are switched off for two
 * frames so hundreds of elements do not animate their colours at once, which is what made
 * the toggle feel stuck on phones.
 */
export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.classList.remove("light", "dark");
  root.classList.add(theme);
  root.style.colorScheme = theme;
  try { localStorage.setItem("theme", theme); } catch { /* private mode */ }
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0b1220" : "#ffffff");
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
  listeners.forEach((l) => l());
}

let booted = false;
function boot() {
  if (booted || typeof document === "undefined") return;
  booted = true;
  const t = initialTheme();
  if (readTheme() !== t || !document.documentElement.classList.contains(t)) applyTheme(t);
}

export function useTheme() {
  boot();
  const theme = useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    readTheme,
    () => "light" as Theme
  );
  return { theme, setTheme: applyTheme };
}
