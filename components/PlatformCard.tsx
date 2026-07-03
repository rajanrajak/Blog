"use client";

import type { PlatformConfig } from "@/lib/platforms";

interface PlatformCardProps {
  platform: PlatformConfig;
  selected: boolean;
  onSelect: (enumValue: PlatformConfig["enum"]) => void;
}

export default function PlatformCard({
  platform,
  selected,
  onSelect,
}: PlatformCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(platform.enum)}
      className={`group w-full rounded-xl border-2 p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
        selected
          ? "border-indigo-600 bg-indigo-50 shadow-md dark:border-indigo-500 dark:bg-indigo-900/30"
          : "border-gray-200 bg-white hover:border-indigo-300 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-indigo-600"
      }`}
      aria-pressed={selected}
    >
      <span className="text-3xl">{platform.icon}</span>
      <h3
        className={`mt-3 text-lg font-semibold ${
          selected
            ? "text-indigo-700 dark:text-indigo-300"
            : "text-gray-900 dark:text-white"
        }`}
      >
        {platform.name}
      </h3>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
        {platform.shortDescription}
      </p>
      {selected && (
        <span className="mt-3 inline-flex items-center text-sm font-medium text-indigo-600 dark:text-indigo-400">
          ✓ Selected
        </span>
      )}
    </button>
  );
}
