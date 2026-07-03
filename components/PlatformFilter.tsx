"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { PLATFORMS } from "@/lib/platforms";

export default function PlatformFilter() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const current = searchParams.get("platform") ?? "";

  const buildHref = (platform: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (platform) params.set("platform", platform);
    else params.delete("platform");
    params.delete("page");
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  return (
    <div className="mb-6 flex flex-wrap gap-2">
      <Link
        href={buildHref("")}
        className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
          !current
            ? "bg-indigo-600 text-white"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300"
        }`}
      >
        All
      </Link>
      {PLATFORMS.map((p) => (
        <Link
          key={p.slug}
          href={buildHref(p.slug)}
          className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium transition ${
            current === p.slug
              ? "bg-indigo-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300"
          }`}
        >
          <span>{p.icon}</span>
          {p.name}
        </Link>
      ))}
    </div>
  );
}
