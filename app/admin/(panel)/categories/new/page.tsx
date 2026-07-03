import type { Metadata } from "next";
import CategoryForm from "@/components/admin/CategoryForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Add Category",
  description: "Create a new blog category.",
};

export default function NewCategoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Add Category</h1>
        <p className="mt-2 text-gray-600">Create a new blog category.</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <CategoryForm />
      </div>
    </div>
  );
}
