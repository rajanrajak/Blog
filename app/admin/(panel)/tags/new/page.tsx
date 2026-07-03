import type { Metadata } from "next";
import TagForm from "@/components/admin/TagForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Add Tag",
  description: "Create a new blog tag.",
};

export default function NewTagPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Add Tag</h1>
        <p className="mt-2 text-gray-600">Create a new tag for blog posts.</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <TagForm />
      </div>
    </div>
  );
}
