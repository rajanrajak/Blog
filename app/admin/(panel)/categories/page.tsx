import type { Metadata } from "next";
import Link from "next/link";
import DeleteCategoryButton from "@/components/admin/DeleteCategoryButton";
import EmptyState from "@/components/EmptyState";
import { getAllCategoriesAdmin } from "@/lib/queries";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Manage Categories",
  description: "Create, edit, and delete blog categories.",
  alternates: { canonical: `${SITE_URL}/admin/categories` },
};

export default async function AdminCategoriesPage() {
  const categories = await getAllCategoriesAdmin();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Categories</h1>
          <p className="mt-2 text-gray-600">Manage all blog categories.</p>
        </div>
        <Link
          href="/admin/categories/new"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Add Category
        </Link>
      </div>

      {categories.length === 0 ? (
        <EmptyState
          title="No categories yet"
          description="Create your first category to organize posts."
          actionLabel="Add Category"
          actionHref="/admin/categories/new"
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100 text-sm">
              <thead className="bg-gray-50">
                <tr className="text-left">
                  <th className="px-4 py-3 font-semibold text-gray-700">Title</th>
                  <th className="px-4 py-3 font-semibold text-gray-700">Slug</th>
                  <th className="px-4 py-3 font-semibold text-gray-700">Posts</th>
                  <th className="px-4 py-3 text-right font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {categories.map((category) => (
                  <tr key={category.id}>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {category.title}
                    </td>
                    <td className="px-4 py-3 text-gray-500">/{category.slug}</td>
                    <td className="px-4 py-3 text-gray-600">{category._count.posts}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-3">
                        <Link
                          href={`/admin/categories/${category.id}/edit`}
                          className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
                        >
                          Edit
                        </Link>
                        <DeleteCategoryButton
                          id={category.id}
                          title={category.title}
                          postCount={category._count.posts}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
