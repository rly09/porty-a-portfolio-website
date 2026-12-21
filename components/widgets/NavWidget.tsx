import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { WidgetCard } from "./WidgetCard";

interface NavWidgetProps {
  href: string;
  title: string;
  caption: string;
  icon: LucideIcon;
  iconClassName: string;
  /** Hover border in the section's accent colour. */
  hoverClassName: string;
  order: number;
  /** Icon beside the text instead of above it. */
  compact?: boolean;
}

export function NavWidget({ href, title, caption, icon: Icon, iconClassName, hoverClassName, order, compact }: NavWidgetProps) {
  return (
    <WidgetCard
      href={href}
      order={order}
      className={cn("flex p-3", compact ? "items-center gap-3" : "h-[116px] flex-col justify-between", hoverClassName)}
    >
      <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ease-settle motion-safe:group-hover:scale-110", iconClassName)}>
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <span>
        <span className="block font-display text-base leading-tight text-mono-950 dark:text-mono-50">
          {title}
        </span>
        <span className="block text-xs text-mono-600 dark:text-mono-400">{caption}</span>
      </span>
    </WidgetCard>
  );
}
