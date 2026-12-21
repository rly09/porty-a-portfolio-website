import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { WidgetCard } from "./WidgetCard";

/** Full-bleed photo widget: the app screens fill the card, the title sits on a gradient. */
export function FeaturedProjectWidget({ horizontal }: { horizontal: boolean }) {
  return (
    <WidgetCard
      href="/projects#bolo-ai"
      order={4}
      className="min-h-0 flex-1 bg-black hover:border-accent-amber/60 dark:bg-black dark:hover:border-accent-amber/60"
    >
      <Image
        src="/assets/boloai.png"
        alt="Bolo AI voice assistant screens"
        fill
        preload
        sizes="(min-width: 1024px) 900px, 480px"
        // The artwork's left third repeats the name: zoom onto the phone screens on
        // small frames, and fade it out behind the text on the wide one.
        className={cn(
          "object-cover transition-transform duration-700 ease-settle",
          horizontal
            ? "object-[50%_40%] motion-safe:group-hover:scale-[1.04]"
            : "origin-right scale-[1.3] object-right motion-safe:group-hover:scale-[1.36]"
        )}
      />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0",
          horizontal
            ? "bg-gradient-to-r from-black via-black/80 to-transparent"
            : "bg-gradient-to-t from-black/90 via-black/30 to-transparent"
        )}
      />

      <span className="absolute top-3 left-3 rounded-full bg-black/45 px-2.5 py-1 font-mono text-[10px] font-medium tracking-widest text-accent-amber uppercase backdrop-blur-md">
        Featured
      </span>
      <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition duration-300 ease-settle group-hover:bg-accent-amber group-hover:text-black">
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 ease-settle motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          aria-hidden
        />
      </span>

      <div className={cn("absolute", horizontal ? "inset-y-0 left-0 flex w-1/2 flex-col justify-center p-8" : "inset-x-0 bottom-0 p-4")}>
        <h2 className={cn("font-display leading-tight text-white", horizontal ? "text-4xl" : "text-xl")}>
          Bolo AI
        </h2>
        <p className={cn("mt-1 text-white/70", horizontal ? "mt-2 max-w-sm text-sm leading-relaxed" : "text-xs")}>
          {horizontal
            ? "A voice assistant for Android. Speak naturally and it makes calls, sets alarms and plays music for you."
            : "Voice assistant for Android"}
        </p>
      </div>
    </WidgetCard>
  );
}
