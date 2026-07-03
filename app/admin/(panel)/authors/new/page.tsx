import type { Metadata } from "next";
import AuthorForm from "@/components/admin/AuthorForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Add Author",
  description: "Create a new blog author.",
};

export default function NewAuthorPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Add Author</h1>
        <p className="mt-2 text-gray-600">Create a new author profile for blog posts.</p>
      </div>
      <div className="max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <AuthorForm />
      </div>
    </div>
  );
}
