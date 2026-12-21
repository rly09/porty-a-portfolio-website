"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { AppLauncherContext } from "./AppLauncher";
import { AppScreen } from "./AppScreen";
import { DeviceProvider, useDevice } from "./DeviceContext";
import { DeviceFrame } from "./DeviceFrame";
import { HOME_MESSAGE, ROUTE_MESSAGE } from "./EmbedBridge";
import { DeviceSwitcher } from "./ui/DeviceSwitcher";
import { WidgetGrid } from "./widgets/WidgetGrid";

/** The home page address that reopens a section inside the frame after a refresh. */
function homeUrl(path: string | null) {
  return path ? `/?app=${encodeURIComponent(path)}` : "/";
}

/** Only pages of this site, and never the home page inside itself. */
function readAppParam() {
  const path = new URLSearchParams(window.location.search).get("app");
  return path && path.startsWith("/") && !path.startsWith("//") && path !== "/" ? path : null;
}

function DeviceShowcase() {
  const { device, setDevice } = useDevice();
  // The page the frame opened, and the one it shows now after links inside it.
  const [app, setApp] = useState<string | null>(null);
  const [currentPath, setCurrentPath] = useState("");

  const open = useCallback((href: string) => {
    setApp(href);
    setCurrentPath(href);
    // Its own history entry, so Back returns to the home screen.
    window.history.pushState(null, "", homeUrl(href));
  }, []);

  const close = useCallback(() => {
    setApp(null);
    window.history.replaceState(null, "", "/");
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const path = readAppParam();
      setApp(path);
      if (path) setCurrentPath(path);
    };
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type === ROUTE_MESSAGE && typeof event.data.path === "string") {
        setCurrentPath(event.data.path);
        window.history.replaceState(window.history.state, "", homeUrl(event.data.path));
      } else if (event.data?.type === HOME_MESSAGE) {
        setApp(null);
        window.history.replaceState(null, "", "/");
      }
    };

    // Reopens the section after a refresh or from a shared link.
    const restore = requestAnimationFrame(onPopState);
    window.addEventListener("popstate", onPopState);
    window.addEventListener("message", onMessage);
    return () => {
      cancelAnimationFrame(restore);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return (
    <AppLauncherContext.Provider value={open}>
      <DeviceFrame
        overlay={
          <AnimatePresence>
            {app && <AppScreen key={app} src={app} currentPath={currentPath} device={device} onClose={close} />}
          </AnimatePresence>
        }
      >
        {/* The key replays the widget entrance on each device. Hidden from keyboards while a section is open. */}
        <div className="contents" inert={app !== null}>
          <WidgetGrid key={device} device={device} />
        </div>
      </DeviceFrame>
      {/* Phones are too narrow for the larger devices to stay readable. */}
      <DeviceSwitcher activeDevice={device} onChange={setDevice} className="hidden md:flex" />
    </AppLauncherContext.Provider>
  );
}

export function HomeShowcase() {
  return (
    <DeviceProvider defaultDevice="mobile">
      <DeviceShowcase />
    </DeviceProvider>
  );
}
