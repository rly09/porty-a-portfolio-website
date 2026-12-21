"use client";

import { createContext, useContext } from "react";

/** Opens a section inside the device frame instead of leaving the home page. */
export const AppLauncherContext = createContext<((href: string) => void) | null>(null);

export function useAppLauncher() {
  return useContext(AppLauncherContext);
}
