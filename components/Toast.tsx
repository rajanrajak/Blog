"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const messages: Record<string, string> = {
  created: "Record created successfully.",
  updated: "Record updated successfully.",
  deleted: "Record deleted successfully.",
};

export default function Toast() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const toast = searchParams.get("toast");
  const message = toast ? messages[toast] : null;

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      const url = new URL(window.location.href);
      url.searchParams.delete("toast");
      router.replace(url.pathname + url.search);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast, router]);

  if (!message) return null;

  return (
    <div
      role="status"
      className="fixed right-4 top-4 z-50 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800 shadow-lg"
    >
      {message}
    </div>
  );
}
