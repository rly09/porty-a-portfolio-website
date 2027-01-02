import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { WidgetCard } from "./WidgetCard";

const tagStyle = "rounded-md bg-mono-900 px-2 py-1 text-xs text-accent-amber";

/** Full-bleed photo widget: the campus fills the card, the title sits on a gradient. */
export function FeaturedProjectWidget({ horizontal }: { horizontal: boolean }) {
  return (
    <WidgetCard
      href="/projects#srm-campus-walk"
      order={4}
      className="min-h-0 flex-1 bg-black hover:border-accent-amber/60 dark:bg-black dark:hover:border-accent-amber/60"
    >
      {/* On the wide card the picture sits to the right, so the arch stays clear of the text. */}
      <div className={cn("absolute inset-y-0 right-0", horizontal ? "w-[70%]" : "w-full")}>
        <Image
          src="/assets/srm-campus-walk-wide.jpg"
          alt="3D campus entrance with its arch, and a character standing in front"
          fill
          preload
          sizes="(min-width: 1024px) 640px, 540px"
          className={cn("object-cover", horizontal ? "object-[50%_45%]" : "object-[56%_50%]")}
        />
      </div>
      <div
        aria-hidden
        className={cn(
          "absolute inset-0",
          horizontal
            ? "bg-gradient-to-r from-black from-30% via-black/60 via-50% to-transparent to-75%"
            : "bg-gradient-to-t from-black/90 via-black/30 to-transparent"
        )}
      />

      {!horizontal && <span className={cn(tagStyle, "absolute top-3 left-3")}>Featured</span>}
      <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-mono-800 text-white transition-colors group-hover:bg-accent-amber group-hover:text-black">
        <ArrowUpRight className="h-4 w-4" aria-hidden />
      </span>

      <div className={cn("absolute", horizontal ? "inset-y-0 left-0 flex w-3/5 flex-col justify-center p-8" : "inset-x-0 bottom-0 p-4")}>
        <div className="flex items-center gap-3">
          <h2 className={cn("font-display leading-tight text-white", horizontal ? "text-3xl whitespace-nowrap" : "text-xl")}>
            SRM Campus Walk
          </h2>
          {/* The wide card is too short for the tag to sit above the title. */}
          {horizontal && <span className={tagStyle}>Featured</span>}
        </div>
        <p className={cn("mt-1 text-white/70", horizontal ? "mt-2 max-w-xs text-sm leading-relaxed" : "text-xs")}>
          {horizontal
            ? "An unofficial 3D version of the SRM Kattankulathur campus. Walk it, ride a scooter or take the shuttle."
            : "Unofficial 3D campus in the browser"}
        </p>
      </div>
    </WidgetCard>
  );
}
