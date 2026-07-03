import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostForm from "@/components/admin/PostForm";
import {
  getAuthorsForSelect,
  getCategoriesForSelect,
  getPostByIdAdmin,
  getTagsForSelect,
} from "@/lib/queries";

export const dynamic = "force-dynamic";

interface EditPostPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: EditPostPageProps): Promise<Metadata> {
  const { id } = await params;
  const post = await getPostByIdAdmin(Number(id));
  return { title: post ? `Edit: ${post.title}` : "Edit Post" };
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  const { id } = await params;
  const postId = Number(id);

  if (Number.isNaN(postId)) notFound();

  const [post, categories, authors, tags] = await Promise.all([
    getPostByIdAdmin(postId),
    getCategoriesForSelect(),
    getAuthorsForSelect(),
    getTagsForSelect(),
  ]);

  if (!post) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Edit Post</h1>
        <p className="mt-2 text-gray-600">
          Update &ldquo;{post.title}&rdquo;
        </p>
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <PostForm categories={categories} authors={authors} tags={tags} post={post} />
      </div>
    </div>
  );
}
