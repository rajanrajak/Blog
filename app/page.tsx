import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import BlogCard from "@/components/BlogCard";
import CategoryCard from "@/components/CategoryCard";
import { getAllCategories, getLatestPosts } from "@/lib/queries";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Home",
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [{ url: "https://picsum.photos/seed/devblog-home/1200/630" }],
  },
};

export default async function HomePage() {
  const [latestPosts, categories] = await Promise.all([
    getLatestPosts(6),
    getAllCategories(),
  ]);

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <Hero title={SITE_NAME} description={SITE_DESCRIPTION} />
      </div>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Latest Posts</h2>
            <p className="mt-1 text-gray-600">Fresh reads from the DevBlog team.</p>
          </div>
          <Link
            href="/blog"
            className="text-sm font-medium text-indigo-600 transition hover:text-indigo-800"
          >
            View all
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="border-t border-gray-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Categories</h2>
            <p className="mt-1 text-gray-600">Explore topics that matter to developers.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
