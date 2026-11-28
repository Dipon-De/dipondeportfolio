import { useEffect, useState } from "react";

export const THEMES = [
  { id: "classic", label: "Classic Gold", dot: "#d9b97a", className: "" },
  { id: "purple", label: "Purple Dark", dot: "#c770f0", className: "theme-purple" },
  { id: "light", label: "Purple Light", dot: "#8a3fc4", className: "theme-light" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];
const EVENT = "themechange";

export function readStoredTheme(): ThemeId {
  const v = localStorage.getItem("theme");
  if (v === "purple" || v === "dark") return "purple";
  if (v === "light") return "light";
  return "classic";
}

export function applyTheme(id: ThemeId) {
  const root = document.documentElement;
  THEMES.forEach((t) => t.className && root.classList.remove(t.className));
  const t = THEMES.find((x) => x.id === id);
  if (t?.className) root.classList.add(t.className);
  localStorage.setItem("theme", id);
  window.dispatchEvent(new CustomEvent(EVENT, { detail: id }));
}

/** Current theme id; "classic" until hydrated. */
export function useTheme(): ThemeId {
  const [theme, setTheme] = useState<ThemeId>("classic");
  useEffect(() => {
    setTheme(readStoredTheme());
    const on = (e: Event) => setTheme((e as CustomEvent<ThemeId>).detail);
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return theme;
}

/** Runs before paint (inlined in <head>) to avoid a flash. */
export const themeBootScript = `try{var v=localStorage.getItem("theme");var c=v==="purple"||v==="dark"?"theme-purple":v==="light"?"theme-light":"";if(c)document.documentElement.classList.add(c)}catch(e){}`;
