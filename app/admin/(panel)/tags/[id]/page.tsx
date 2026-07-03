import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DeleteTagButton from "@/components/admin/DeleteTagButton";
import TagBadge from "@/components/TagBadge";
import { getTagByIdAdmin } from "@/lib/queries";

export const dynamic = "force-dynamic";

interface ViewTagPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ViewTagPageProps): Promise<Metadata> {
  const { id } = await params;
  const tag = await getTagByIdAdmin(Number(id));
  return { title: tag ? tag.name : "Tag Details" };
}

export default async function ViewTagPage({ params }: ViewTagPageProps) {
  const { id } = await params;
  const tagId = Number(id);

  if (Number.isNaN(tagId)) notFound();

  const tag = await getTagByIdAdmin(tagId);
  if (!tag) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/admin/tags"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
          >
            &larr; Back to Tags
          </Link>
          <h1 className="mt-3 text-3xl font-bold text-gray-900">{tag.name}</h1>
          <p className="mt-2 text-gray-600">{tag.description || "No description provided."}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/admin/tags/${tag.id}/edit`}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Edit
          </Link>
          <DeleteTagButton id={tag.id} name={tag.name} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-1">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Tag Details
          </h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-gray-500">Slug</dt>
              <dd className="font-medium text-gray-900">/{tag.slug}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Color</dt>
              <dd className="mt-1">
                <TagBadge tag={tag} linked={false} prefix="" />
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Status</dt>
              <dd className="font-medium text-gray-900">
                {tag.active ? "Active" : "Inactive"}
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Posts</dt>
              <dd className="font-medium text-gray-900">{tag._count.posts}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Created</dt>
              <dd className="font-medium text-gray-900">
                {new Date(tag.createdAt).toLocaleString()}
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Updated</dt>
              <dd className="font-medium text-gray-900">
                {new Date(tag.updatedAt).toLocaleString()}
              </dd>
            </div>
          </dl>
          <Link
            href={`/tags/${tag.slug}`}
            className="mt-6 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-800"
          >
            View public page
          </Link>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-semibold text-gray-900">
            Posts using this tag
          </h2>
          {tag.posts.length === 0 ? (
            <p className="mt-4 text-sm text-gray-500">No posts assigned yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-gray-100">
              {tag.posts.map((post) => (
                <li key={post.id} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    <Link
                      href={`/admin/posts/${post.id}/edit`}
                      className="font-medium text-gray-900 hover:text-indigo-600"
                    >
                      {post.title}
                    </Link>
                    <p className="text-xs text-gray-500">
                      {post.category.title} &middot;{" "}
                      {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-sm text-indigo-600 hover:text-indigo-800"
                  >
                    View
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
