"use client";

import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggle } = useContext(ThemeContext);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <button
      aria-label="Переключить тему"
      onClick={toggle}
      className="glass-panel flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition hover:border-white/30"
    >
      {theme === "light" ? "🌞" : "🌙"}
    </button>
  );
}
