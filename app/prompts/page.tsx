import type { Metadata } from "next";
import { Suspense } from "react";
import PromptCard from "@/components/PromptCard";
import PlatformFilter from "@/components/PlatformFilter";
import Pagination from "@/components/Pagination";
import EmptyState from "@/components/EmptyState";
import { getPrompts } from "@/lib/queries";
import { slugToPlatform } from "@/lib/platforms";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

interface PromptsPageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    platform?: string;
    category?: string;
  }>;
}

export const metadata: Metadata = {
  title: "AI Prompts",
  description: "Browse AI prompts for ChatGPT, Claude, GitHub Copilot, and Cursor.",
  alternates: { canonical: `${SITE_URL}/prompts` },
};

export default async function PromptsPage({ searchParams }: PromptsPageProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const platform = params.platform ? slugToPlatform(params.platform) : undefined;

  const result = await getPrompts({
    page,
    search: params.search,
    platform,
    categorySlug: params.category,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">AI Prompts</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          {result.total} {result.total === 1 ? "prompt" : "prompts"} in the library
        </p>
      </header>

      <Suspense fallback={<div className="mb-6 h-10 animate-pulse rounded-lg bg-gray-200" />}>
        <PlatformFilter />
      </Suspense>

      {result.prompts.length === 0 ? (
        <EmptyState
          title="No prompts found"
          description="Create your first prompt in the AI Workspace."
          actionLabel="Create Prompt"
          actionHref="/workspace"
        />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {result.prompts.map((prompt) => (
              <PromptCard key={prompt.id} prompt={prompt} />
            ))}
          </div>
          <Pagination
            currentPage={result.page}
            totalPages={result.totalPages}
            basePath="/prompts"
            searchParams={{
              ...(params.platform ? { platform: params.platform } : {}),
              ...(params.search ? { search: params.search } : {}),
            }}
          />
        </>
      )}
    </div>
  );
}
