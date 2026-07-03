"use client";

import type { AIPlatform } from "@prisma/client";
import { PLATFORMS, PLATFORM_MAP } from "@/lib/platforms";
import PlatformCard from "@/components/PlatformCard";

interface AIPlatformSelectorProps {
  value: AIPlatform;
  onChange: (platform: AIPlatform) => void;
  name?: string;
}

export default function AIPlatformSelector({
  value,
  onChange,
  name = "platform",
}: AIPlatformSelectorProps) {
  const helper = PLATFORM_MAP[value]?.helperMessage;

  return (
    <div className="space-y-4">
      <input type="hidden" name={name} value={value} />
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Choose AI Platform
        </h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Select the platform this prompt is optimized for.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {PLATFORMS.map((platform) => (
          <PlatformCard
            key={platform.enum}
            platform={platform}
            selected={value === platform.enum}
            onSelect={onChange}
          />
        ))}
      </div>
      {helper && (
        <p className="rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm text-indigo-800 dark:border-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-200">
          {helper}
        </p>
      )}
    </div>
  );
}
