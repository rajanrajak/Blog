import Link from "next/link";
import type { PromptWithCategory } from "@/types";
import PlatformBadge from "@/components/PlatformBadge";

interface PromptCardProps {
  prompt: PromptWithCategory;
}

export default function PromptCard({ prompt }: PromptCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-3">
        <PlatformBadge platform={prompt.platform} />
      </div>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
        <Link
          href={`/prompts/${prompt.slug}`}
          className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          {prompt.title}
        </Link>
      </h2>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
        {prompt.description}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-700 dark:text-gray-300">
          {prompt.category.title}
        </span>
        {prompt.tags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-500 dark:bg-gray-700 dark:text-gray-400"
          >
            #{tag}
          </span>
        ))}
      </div>
      <Link
        href={`/prompts/${prompt.slug}`}
        className="mt-4 inline-flex w-fit items-center text-sm font-medium text-indigo-600 transition hover:text-indigo-800 dark:text-indigo-400"
      >
        View Prompt
        <span aria-hidden="true" className="ml-1 transition group-hover:translate-x-1">
          &rarr;
        </span>
      </Link>
    </article>
  );
}
