import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryForm from "@/components/admin/CategoryForm";
import { getCategoryByIdAdmin } from "@/lib/queries";

export const dynamic = "force-dynamic";

interface EditCategoryPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: EditCategoryPageProps): Promise<Metadata> {
  const { id } = await params;
  const category = await getCategoryByIdAdmin(Number(id));
  return { title: category ? `Edit: ${category.title}` : "Edit Category" };
}

export default async function EditCategoryPage({ params }: EditCategoryPageProps) {
  const { id } = await params;
  const categoryId = Number(id);

  if (Number.isNaN(categoryId)) notFound();

  const category = await getCategoryByIdAdmin(categoryId);
  if (!category) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Edit Category</h1>
        <p className="mt-2 text-gray-600">
          Update &ldquo;{category.title}&rdquo;
        </p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <CategoryForm category={category} />
      </div>
    </div>
  );
}
