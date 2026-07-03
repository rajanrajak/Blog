import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AuthorForm from "@/components/admin/AuthorForm";
import { getAuthorByIdAdmin } from "@/lib/queries";

export const dynamic = "force-dynamic";

interface EditAuthorPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: EditAuthorPageProps): Promise<Metadata> {
  const { id } = await params;
  const author = await getAuthorByIdAdmin(Number(id));
  return { title: author ? `Edit: ${author.name}` : "Edit Author" };
}

export default async function EditAuthorPage({ params }: EditAuthorPageProps) {
  const { id } = await params;
  const authorId = Number(id);

  if (Number.isNaN(authorId)) notFound();

  const author = await getAuthorByIdAdmin(authorId);
  if (!author) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Edit Author</h1>
        <p className="mt-2 text-gray-600">
          Update &ldquo;{author.name}&rdquo;
        </p>
      </div>
      <div className="max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <AuthorForm author={author} />
      </div>
    </div>
  );
}
