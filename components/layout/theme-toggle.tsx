"use client";

import { useTheme } from "@/components/providers/theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle/60 bg-bg-primary/80 text-xs text-text-secondary hover:border-brand/60 hover:text-brand transition-colors"
      aria-label="Alternar tema"
    >
      {theme === "dark" ? "☾" : "☼"}
    </button>
  );
}

