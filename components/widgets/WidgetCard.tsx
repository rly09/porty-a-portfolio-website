"use client";

import Link from "next/link";
import { useAppLauncher } from "@/components/AppLauncher";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface WidgetCardProps {
  href: string;
  children: ReactNode;
  className?: string;
  /** Position in the staggered entrance. */
  order?: number;
}

export function WidgetCard({ href, children, className, order = 0 }: WidgetCardProps) {
  const launch = useAppLauncher();
  return (
    <Link
      href={href}
      onClick={(event) => {
        // Opens the section inside the device frame; modified clicks still open a real tab.
        if (!launch || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        launch(href);
      }}
      style={{ animationDelay: `${80 + order * 50}ms` }}
      className={cn(
        "group relative block animate-widget-enter overflow-hidden rounded-2xl",
        "border border-mono-200 bg-white dark:border-mono-800 dark:bg-mono-900",
        "transition duration-300 ease-settle hover:border-mono-400 active:scale-[0.97] dark:hover:border-mono-600",
        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-blue",
        className
      )}
    >
      {children}
    </Link>
  );
}
