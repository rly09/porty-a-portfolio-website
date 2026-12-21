"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Message types shared with the home screen's device frame. */
export const ROUTE_MESSAGE = "portfolio:route";
export const HOME_MESSAGE = "portfolio:home";

/** Runs before paint, so the site header never flashes inside the frame. */
export const EMBED_SCRIPT = `if(window.self!==window.top){document.documentElement.setAttribute("data-embed","")}`;

/**
 * When a page is shown inside the home screen's device frame, tells the frame
 * which page is open, and sends links to the home page back to the frame
 * instead of loading the home page inside itself.
 */
export function EmbedBridge() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.self === window.top) return;
    const { search, hash, origin } = window.location;
    window.parent.postMessage({ type: ROUTE_MESSAGE, path: pathname + search + hash }, origin);
  }, [pathname]);

  useEffect(() => {
    if (window.self === window.top) return;
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      if (url.origin === window.location.origin && url.pathname === "/") {
        event.preventDefault();
        window.parent.postMessage({ type: HOME_MESSAGE }, window.location.origin);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
