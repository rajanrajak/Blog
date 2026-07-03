import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import PlatformBadge from "@/components/PlatformBadge";
import CopyButton from "@/components/CopyButton";
import PromptCard from "@/components/PromptCard";
import { getPromptBySlug, getPrompts } from "@/lib/queries";
import { PLATFORM_MAP } from "@/lib/platforms";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

interface PromptDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PromptDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const prompt = await getPromptBySlug(slug);
  if (!prompt) return { title: "Prompt Not Found" };
  return {
    title: prompt.title,
    description: prompt.description,
    alternates: { canonical: `${SITE_URL}/prompts/${prompt.slug}` },
    openGraph: {
      title: prompt.title,
      description: prompt.description,
      url: `${SITE_URL}/prompts/${prompt.slug}`,
    },
  };
}

export default async function PromptDetailPage({ params }: PromptDetailProps) {
  const { slug } = await params;
  const prompt = await getPromptBySlug(slug);
  if (!prompt) notFound();

  const platformConfig = PLATFORM_MAP[prompt.platform];

  const related = await getPrompts({
    platform: prompt.platform,
    page: 1,
  });
  const relatedPrompts = related.prompts
    .filter((p) => p.id !== prompt.id)
    .slice(0, 3);

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Prompts", href: "/prompts" },
          { label: prompt.title },
        ]}
      />

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <PlatformBadge platform={prompt.platform} size="md" />
          <Link
            href={`/categories/${prompt.category.slug}`}
            className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 dark:bg-gray-700 dark:text-gray-300"
          >
            {prompt.category.title}
          </Link>
        </div>

        <h1 className="mt-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
          {prompt.title}
        </h1>
        <p className="mt-3 text-gray-600 dark:text-gray-300">{prompt.description}</p>

        <p className="mt-3 text-sm text-indigo-600 dark:text-indigo-400">
          Optimized for {platformConfig.name}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {prompt.tags.map((tag) => (
            <span
              key={tag}
              className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-700 dark:text-gray-300"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="mt-6">
          <CopyButton text={prompt.content} />
        </div>

        <div className="mt-6 rounded-xl bg-gray-50 p-6 dark:bg-gray-900">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            Full Prompt
          </h2>
          <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-gray-800 dark:text-gray-200">
            {prompt.content}
          </pre>
        </div>
      </div>

      {relatedPrompts.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
            More {platformConfig.name} Prompts
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPrompts.map((p) => (
              <PromptCard key={p.id} prompt={p} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
