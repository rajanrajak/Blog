import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogCard from "@/components/BlogCard";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import PopularTags from "@/components/PopularTags";
import TagBadge from "@/components/TagBadge";
import { getPopularTags, getPostsByTagSlug, getTagBySlug } from "@/lib/queries";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

interface TagPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = await getTagBySlug(slug);

  if (!tag) {
    return { title: "Tag Not Found" };
  }

  const url = `${SITE_URL}/tags/${tag.slug}`;
  const description =
    tag.description ||
    `Browse ${tag._count.posts} posts tagged with ${tag.name} on DevBlog.`;

  return {
    title: `${tag.name} Posts`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${tag.name} | DevBlog`,
      description,
      url,
    },
  };
}

export default async function TagPage({ params, searchParams }: TagPageProps) {
  const { slug } = await params;
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);

  const [tag, popularTags] = await Promise.all([
    getTagBySlug(slug),
    getPopularTags(10),
  ]);

  if (!tag) notFound();

  const { posts, totalPages } = await getPostsByTagSlug(slug, page);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="flex-1">
          <header className="mb-8">
            <p className="text-sm font-medium text-indigo-600">Tag</p>
            <div className="mt-2">
              <TagBadge tag={tag} linked={false} prefix="#" size="md" />
            </div>
            {tag.description && (
              <p className="mt-3 max-w-2xl text-gray-600">{tag.description}</p>
            )}
            <p className="mt-3 text-sm text-gray-500">
              {tag._count.posts} {tag._count.posts === 1 ? "post" : "posts"}
            </p>
          </header>

          {posts.length === 0 ? (
            <EmptyState
              title="No posts with this tag"
              description="Posts will appear here once they are tagged and published."
              actionLabel="Browse all posts"
              actionHref="/blog"
            />
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
                {posts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                basePath={`/tags/${slug}`}
              />
            </>
          )}
        </div>

        <aside className="lg:w-72">
          <PopularTags tags={popularTags} />
        </aside>
      </div>
    </div>
  );
}
