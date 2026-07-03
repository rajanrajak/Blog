import type { Metadata } from "next";
import Link from "next/link";
import { getAdminStats } from "@/lib/queries";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Overview of posts, categories, and recent activity.",
  alternates: { canonical: `${SITE_URL}/admin/dashboard` },
};

export default async function AdminDashboardPage() {
  const { totalPosts, totalCategories, publishedPosts, recentPosts } =
    await getAdminStats();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Overview of your blog content.</p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Posts</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">{totalPosts}</p>
        </article>
        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Published</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">{publishedPosts}</p>
        </article>
        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Categories</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">{totalCategories}</p>
        </article>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-gray-900">Recent Posts</h2>
          <Link
            href="/admin/posts"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
          >
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100 text-sm">
            <thead>
              <tr className="text-left text-gray-500">
                <th className="px-3 py-2 font-medium">Title</th>
                <th className="px-3 py-2 font-medium">Category</th>
                <th className="px-3 py-2 font-medium">Status</th>
                <th className="px-3 py-2 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentPosts.map((post) => (
                <tr key={post.id}>
                  <td className="px-3 py-3 font-medium text-gray-900">
                    <Link
                      href={`/admin/posts/${post.id}/edit`}
                      className="hover:text-indigo-600"
                    >
                      {post.title}
                    </Link>
                  </td>
                  <td className="px-3 py-3 text-gray-600">{post.category.title}</td>
                  <td className="px-3 py-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${
                        post.published
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {post.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-gray-500">
                    {new Date(post.updatedAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
