"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import type { DeviceType } from "@/types/device";
import { cn } from "@/lib/utils";

/**
 * Each frame renders the page at a real device width and scales it to fit,
 * so the phone shows the phone layout and the desktop shows the desktop one.
 */
const VIRTUAL_WIDTH: Record<DeviceType, number> = { mobile: 360, tablet: 700, desktop: 1024 };

/**
 * Text size the open page should appear at on screen, in CSS pixels. The page's
 * base font is raised to make up for the frame's scale-down, so the larger
 * frames keep their real layouts but stay as readable as the phone frame.
 * Breakpoints use the browser's default font size, so layouts don't change.
 */
const TARGET_TEXT_PX = 15;
const MAX_ROOT_PX = 24;

/** Space kept clear at the top of the screen for the island or window bar. */
const TOP_INSET: Record<DeviceType, number> = { mobile: 40, tablet: 8, desktop: 32 };

const TITLES: Record<string, string> = {
  projects: "Projects",
  skills: "Skills",
  journey: "Journey",
  blog: "Blog",
};

export function titleFor(path: string) {
  return TITLES[path.split(/[/?#]/)[1] ?? ""] ?? "Roshan Lal Yogi";
}

interface AppScreenProps {
  /** The page the frame opened; later navigation stays inside the frame. */
  src: string;
  /** The page currently showing, for the toolbar title. */
  currentPath: string;
  device: DeviceType;
  onClose: () => void;
}

export function AppScreen({ src, currentPath, device, onClose }: AppScreenProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [loads, setLoads] = useState(0);
  const loaded = loads > 0;

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(([entry]) => {
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  const virtualWidth = VIRTUAL_WIDTH[device];
  const scale = size.width ? size.width / virtualWidth : 1;

  const iframeRef = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const fitText = () => {
      const viewport = viewportRef.current;
      const root = iframeRef.current?.contentDocument?.documentElement;
      if (!viewport || !root) return;
      // On-screen size includes the device frame's own scaling.
      const shown = viewport.getBoundingClientRect().width / virtualWidth;
      if (!shown) return;
      const px = Math.min(MAX_ROOT_PX, Math.max(16, TARGET_TEXT_PX / shown));
      root.style.fontSize = `${px.toFixed(2)}px`;
    };
    fitText();
    // The frame springs to its new size after a device switch, so measure again once it settles.
    const settled = window.setTimeout(fitText, 700);
    window.addEventListener("resize", fitText);
    return () => {
      window.clearTimeout(settled);
      window.removeEventListener("resize", fitText);
    };
  }, [virtualWidth, size.width, loads]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 bottom-0 z-40 flex flex-col bg-background"
      style={{ top: TOP_INSET[device] }}
    >
      <div className="relative flex h-10 shrink-0 items-center border-b border-mono-200 px-2 dark:border-mono-800">
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 items-center gap-0.5 rounded-lg pr-2.5 pl-1 text-sm text-mono-600 transition-colors hover:bg-mono-100 hover:text-mono-950 focus-visible:outline-2 focus-visible:outline-accent-blue dark:text-mono-400 dark:hover:bg-mono-800 dark:hover:text-mono-50"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
          Home
        </button>
        <p className="absolute left-1/2 -translate-x-1/2 font-display text-sm text-mono-950 dark:text-mono-50">
          {titleFor(currentPath)}
        </p>
      </div>

      <div ref={viewportRef} className="relative min-h-0 flex-1 overflow-hidden">
        {size.width > 0 && (
          <iframe
            src={src}
            title={`${titleFor(currentPath)}, inside the ${device} frame`}
            ref={iframeRef}
            // Each full page load inside the frame resets the text size, so it is fitted again.
            onLoad={() => setLoads((count) => count + 1)}
            className={cn(
              "absolute top-0 left-0 origin-top-left border-0 bg-background transition-opacity duration-300",
              loaded ? "opacity-100" : "opacity-0"
            )}
            style={{
              width: virtualWidth,
              height: size.height / scale,
              transform: `scale(${scale})`,
            }}
          />
        )}
      </div>
    </motion.div>
  );
}
