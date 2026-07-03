import type { Metadata } from "next";
import Link from "next/link";
import PostForm from "@/components/admin/PostForm";
import { getAuthorsForSelect, getCategoriesForSelect } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Add Post",
  description: "Create a new blog post.",
};

export default async function NewPostPage() {
  const [categories, authors] = await Promise.all([
    getCategoriesForSelect(),
    getAuthorsForSelect(),
  ]);

  if (categories.length === 0 || authors.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Add Post</h1>
          <p className="mt-2 text-gray-600">
            Create categories and seed authors before adding posts.
          </p>
        </div>
        <Link
          href="/admin/categories/new"
          className="inline-flex rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Create Category
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Add Post</h1>
        <p className="mt-2 text-gray-600">Create a new blog post.</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <PostForm categories={categories} authors={authors} />
      </div>
    </div>
  );
}
