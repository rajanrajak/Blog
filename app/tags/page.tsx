import type { Metadata } from "next";
import Link from "next/link";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import TagBadge from "@/components/TagBadge";
import { getTagsPaginated } from "@/lib/queries";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

interface TagsPageProps {
  searchParams: Promise<{ page?: string }>;
}

export const metadata: Metadata = {
  title: "Tags",
  description: "Browse all tags and discover posts by topic.",
  alternates: { canonical: `${SITE_URL}/tags` },
};

export default async function TagsPage({ searchParams }: TagsPageProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const { tags, total, totalPages } = await getTagsPaginated(page);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Tags</h1>
        <p className="mt-2 text-gray-600">
          {total} {total === 1 ? "tag" : "tags"} to help you explore topics across the blog.
        </p>
      </header>

      {tags.length === 0 ? (
        <EmptyState
          title="No tags yet"
          description="Tags will appear here once they are created in the admin panel."
          actionLabel="Browse posts"
          actionHref="/blog"
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tags.map((tag) => (
              <Link
                key={tag.id}
                href={`/tags/${tag.slug}`}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <TagBadge tag={tag} linked={false} prefix="" size="md" />
                {tag.description && (
                  <p className="mt-3 text-sm text-gray-600 line-clamp-2">
                    {tag.description}
                  </p>
                )}
                <p className="mt-3 text-xs font-medium text-gray-500">
                  {tag._count.posts} {tag._count.posts === 1 ? "post" : "posts"}
                </p>
              </Link>
            ))}
          </div>
          <Pagination currentPage={page} totalPages={totalPages} basePath="/tags" />
        </>
      )}
    </div>
  );
}
