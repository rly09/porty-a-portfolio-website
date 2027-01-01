"use client";

import { motion } from "framer-motion";
import { Smartphone, Tablet, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DeviceType } from "@/types/device";

interface DeviceSwitcherProps {
  activeDevice: DeviceType;
  onChange: (device: DeviceType) => void;
  className?: string;
}

const devices = [
  { id: "mobile", icon: Smartphone, label: "Mobile" },
  { id: "tablet", icon: Tablet, label: "Tablet" },
  { id: "desktop", icon: Monitor, label: "Desktop" },
] as const;

export function DeviceSwitcher({
  activeDevice,
  onChange,
  className,
}: DeviceSwitcherProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-1 p-1 rounded-full",
        "border border-mono-200 bg-mono-100 dark:border-mono-800 dark:bg-mono-900",
        className
      )}
    >
      {devices.map((device) => {
        const Icon = device.icon;
        const isActive = activeDevice === device.id;

        return (
          <button
            key={device.id}
            onClick={() => onChange(device.id)}
            className={cn(
              "relative flex items-center justify-center w-10 h-10 rounded-full",
              "text-sm font-medium transition-[color,scale] active:scale-[0.97]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-blue",
              isActive
                ? "text-mono-950 dark:text-mono-50"
                : "text-muted hover:text-mono-900 dark:hover:text-mono-100"
            )}
            aria-label={`Switch to ${device.label} view`}
            aria-pressed={isActive}
          >
            {isActive && (
              <motion.div
                layoutId="device-switcher-active"
                className="absolute inset-0 rounded-full border border-mono-200 bg-white dark:border-mono-700 dark:bg-mono-800"
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
            <Icon className="relative z-10 w-4 h-4" aria-hidden />
          </button>
        );
      })}
    </div>
  );
}
