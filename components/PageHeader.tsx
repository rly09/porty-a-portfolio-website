import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const accents = {
  amber: "text-accent-amber",
  blue: "text-accent-blue",
  rose: "text-accent-rose",
  emerald: "text-accent-emerald",
} as const;

/** Page title with a full stop in the section's accent colour. */
export function PageHeader({
  title,
  accent,
  children,
  className,
}: {
  title: string;
  accent: keyof typeof accents;
  children: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("mb-12 md:mb-16", className)}>
      <h1 className="font-display text-5xl tracking-tight text-mono-950 md:text-7xl dark:text-mono-50">
        {title}
        <span className={accents[accent]} aria-hidden>.</span>
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-mono-600 md:text-xl dark:text-mono-400">
        {children}
      </p>
    </header>
  );
}
