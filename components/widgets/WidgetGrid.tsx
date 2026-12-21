import { Code2, FolderKanban, Milestone, NotebookText } from "lucide-react";
import type { DeviceType } from "@/types/device";
import { cn } from "@/lib/utils";
import { DockWidget } from "./DockWidget";
import { FeaturedProjectWidget } from "./FeaturedProjectWidget";
import { NavWidget } from "./NavWidget";

const sections = [
  { href: "/projects", title: "Projects", caption: "Things I built", icon: FolderKanban, iconClassName: "bg-accent-amber/15 text-amber-700 dark:text-accent-amber", hoverClassName: "hover:border-accent-amber/60 dark:hover:border-accent-amber/60" },
  { href: "/skills", title: "Skills", caption: "Tools I use", icon: Code2, iconClassName: "bg-accent-blue/15 text-blue-700 dark:text-accent-blue", hoverClassName: "hover:border-accent-blue/60 dark:hover:border-accent-blue/60" },
  { href: "/journey", title: "Journey", caption: "Experience", icon: Milestone, iconClassName: "bg-accent-rose/15 text-rose-700 dark:text-accent-rose", hoverClassName: "hover:border-accent-rose/60 dark:hover:border-accent-rose/60" },
  { href: "/blog", title: "Blog", caption: "Notes", icon: NotebookText, iconClassName: "bg-accent-emerald/15 text-emerald-700 dark:text-accent-emerald", hoverClassName: "hover:border-accent-emerald/60 dark:hover:border-accent-emerald/60" },
];

export function WidgetGrid({ device }: { device: DeviceType }) {
  return (
    <div className="flex h-full w-full flex-col gap-3">
      <nav
        aria-label="Sections"
        className={cn("grid shrink-0 gap-3", device === "desktop" ? "grid-cols-4" : "grid-cols-2")}
      >
        {sections.map((section, index) => (
          <NavWidget key={section.href} {...section} order={index} compact={device === "tablet"} />
        ))}
      </nav>
      <FeaturedProjectWidget horizontal={device === "desktop"} />
      <DockWidget />
    </div>
  );
}
