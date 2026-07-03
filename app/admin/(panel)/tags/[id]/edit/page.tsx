import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TagForm from "@/components/admin/TagForm";
import { getTagByIdAdmin } from "@/lib/queries";

export const dynamic = "force-dynamic";

interface EditTagPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: EditTagPageProps): Promise<Metadata> {
  const { id } = await params;
  const tag = await getTagByIdAdmin(Number(id));
  return { title: tag ? `Edit: ${tag.name}` : "Edit Tag" };
}

export default async function EditTagPage({ params }: EditTagPageProps) {
  const { id } = await params;
  const tagId = Number(id);

  if (Number.isNaN(tagId)) notFound();

  const tag = await getTagByIdAdmin(tagId);
  if (!tag) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Edit Tag</h1>
        <p className="mt-2 text-gray-600">Update &ldquo;{tag.name}&rdquo;</p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <TagForm tag={tag} />
      </div>
    </div>
  );
}
