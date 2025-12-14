"use client";

import { createContext, useEffect, useMemo, useState } from "react";

type Theme = "light" | "dark";

type ThemeContextType = {
  theme: Theme;
  toggle: () => void;
};

export const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  toggle: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    if (theme === "light") {
      root.style.setProperty("--background", "#f7f7f7");
      root.style.setProperty("--surface", "#ffffff");
      root.style.setProperty("--foreground", "#0b0b0b");
      root.style.setProperty("--muted", "rgba(0,0,0,0.72)");
      root.style.setProperty("--panel-bg", "rgba(255,255,255,0.7)");
      root.style.setProperty("--panel-border", "rgba(0,0,0,0.08)");
    } else {
      root.style.setProperty("--background", "#000000");
      root.style.setProperty("--surface", "#0f0f0f");
      root.style.setProperty("--foreground", "#ffffff");
      root.style.setProperty("--muted", "rgba(255,255,255,0.72)");
      root.style.setProperty("--panel-bg", "rgba(255,255,255,0.04)");
      root.style.setProperty("--panel-border", "rgba(255,255,255,0.08)");
    }
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      toggle: () => setTheme("dark"),
    }),
    [theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
