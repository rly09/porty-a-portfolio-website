"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className={cn("w-10 h-10 rounded-full", className)} />;
  }

  const toggleTheme = () => {
    const update = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Crossfades the whole page, so every surface changes together.
    if (!document.startViewTransition || reduceMotion) {
      update();
    } else {
      document.startViewTransition(() => flushSync(update));
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "relative flex items-center justify-center w-10 h-10 rounded-full",
        "border border-mono-200 dark:border-mono-800",
        "transition-[background-color,scale] hover:bg-mono-100 active:scale-[0.97] dark:hover:bg-mono-800",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue",
        className
      )}
      aria-label="Toggle theme"
    >
      <Sun className="h-5 w-5 rotate-0 scale-100 transition-transform duration-300 dark:-rotate-90 dark:scale-0 text-foreground" />
      <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-transform duration-300 dark:rotate-0 dark:scale-100 text-foreground" />
    </button>
  );
}
