import { SunMoon } from "lucide-react";

import { useTheme } from "@/theme/useTheme";

export function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    <button
      aria-label="Toggle color theme"
      className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-soft)] p-3 text-[var(--ink)] hover:-translate-y-0.5 hover:border-[var(--accent-sky)]"
      onClick={toggleTheme}
      type="button"
    >
      <SunMoon className="h-4 w-4" />
    </button>
  );
}
