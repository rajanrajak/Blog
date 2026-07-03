import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogCard from "@/components/BlogCard";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import { getCategoryBySlug, getPostsByCategorySlug } from "@/lib/queries";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    return { title: "Category Not Found" };
  }

  const url = `${SITE_URL}/categories/${category.slug}`;

  return {
    title: category.title,
    description: category.description,
    alternates: { canonical: url },
    openGraph: {
      title: category.title,
      description: category.description,
      url,
    },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const { slug } = await params;
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);

  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const { posts, totalPages } = await getPostsByCategorySlug(slug, page);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="text-sm font-medium text-indigo-600">Category</p>
        <h1 className="mt-1 text-3xl font-bold text-gray-900">{category.title}</h1>
        <p className="mt-2 max-w-2xl text-gray-600">{category.description}</p>
        <p className="mt-3 text-sm text-gray-500">
          {category._count.posts} {category._count.posts === 1 ? "post" : "posts"}
        </p>
      </header>

      {posts.length === 0 ? (
        <EmptyState
          title="No posts in this category"
          description="Posts will appear here once they are published."
          actionLabel="Browse all posts"
          actionHref="/blog"
        />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            basePath={`/categories/${slug}`}
          />
        </>
      )}
    </div>
  );
}
