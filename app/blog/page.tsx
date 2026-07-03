import type { Metadata } from "next";
import BlogCard from "@/components/BlogCard";
import BlogFilters from "@/components/BlogFilters";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import PopularTags from "@/components/PopularTags";
import { getAllCategories, getPopularTags, getPublishedPosts, getTagsForSelect } from "@/lib/queries";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

interface BlogPageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    category?: string;
    tag?: string;
    tags?: string;
  }>;
}

export const metadata: Metadata = {
  title: "Blog",
  description: "Browse all published articles on DevBlog.",
  alternates: { canonical: `${SITE_URL}/blog` },
};

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const tagSlugs = [
    ...(params.tag ? [params.tag] : []),
    ...(params.tags ? params.tags.split(",").filter(Boolean) : []),
  ];

  const [{ posts, totalPages }, categories, tagOptions, popularTags] =
    await Promise.all([
      getPublishedPosts({
        page,
        search: params.search,
        categorySlug: params.category,
        tagSlugs: tagSlugs.length ? tagSlugs : undefined,
      }),
      getAllCategories(),
      getTagsForSelect(),
      getPopularTags(10),
    ]);

  const filterParams = {
    ...(params.search ? { search: params.search } : {}),
    ...(params.category ? { category: params.category } : {}),
    ...(params.tag ? { tag: params.tag } : {}),
    ...(params.tags ? { tags: params.tags } : {}),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Blog</h1>
        <p className="mt-2 text-gray-600">
          Articles on web development, design, productivity, and more.
        </p>
      </header>

      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="flex-1">
          <BlogFilters
            categories={categories}
            tags={tagOptions}
            currentSearch={params.search}
            currentCategory={params.category}
            currentTag={params.tag}
          />

          {posts.length === 0 ? (
            <EmptyState
              title="No posts found"
              description="Try adjusting your search or filter criteria."
              actionLabel="View all posts"
              actionHref="/blog"
            />
          ) : (
            <>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
                {posts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                basePath="/blog"
                searchParams={filterParams}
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
