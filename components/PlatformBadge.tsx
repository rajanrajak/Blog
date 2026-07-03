"use client";

import type { AIPlatform } from "@prisma/client";
import { PLATFORM_MAP } from "@/lib/platforms";

interface PlatformBadgeProps {
  platform: AIPlatform;
  size?: "sm" | "md";
}

export default function PlatformBadge({ platform, size = "sm" }: PlatformBadgeProps) {
  const config = PLATFORM_MAP[platform];
  const sizeClass =
    size === "md"
      ? "px-3 py-1 text-sm"
      : "px-2 py-0.5 text-xs";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-indigo-50 font-medium text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300 ${sizeClass}`}
    >
      <span aria-hidden="true">{config.icon}</span>
      {config.name}
    </span>
  );
}
