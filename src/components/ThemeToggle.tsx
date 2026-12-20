import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

/** Switches between the light and dark theme. The choice is remembered on this device. */
const ThemeToggle = ({ className = "" }: { className?: string }) => {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={`inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-card text-foreground/80 hover:text-primary hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
    >
      {/* Both icons are in the page; CSS shows the right one, so it is correct before JavaScript loads */}
      <Moon className="w-5 h-5 dark:hidden" aria-hidden="true" />
      <Sun className="w-5 h-5 hidden dark:block" aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
