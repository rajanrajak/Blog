import type { Metadata } from "next";
import Link from "next/link";
import AdminTagFilters from "@/components/admin/AdminTagFilters";
import TagTable from "@/components/admin/TagTable";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import { getTagsPaginatedAdmin } from "@/lib/queries";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Manage Tags",
  description: "Create, edit, and delete blog tags.",
  alternates: { canonical: `${SITE_URL}/admin/tags` },
};

interface AdminTagsPageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: string;
  }>;
}

export default async function AdminTagsPage({ searchParams }: AdminTagsPageProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const status =
    params.status === "active" || params.status === "inactive"
      ? params.status
      : "all";
  const sortBy =
    params.sortBy === "name" ||
    params.sortBy === "createdAt" ||
    params.sortBy === "posts"
      ? params.sortBy
      : "createdAt";
  const sortOrder = params.sortOrder === "asc" ? "asc" : "desc";

  const { tags, totalPages, total } = await getTagsPaginatedAdmin({
    page,
    search: params.search,
    status,
    sortBy,
    sortOrder,
  });

  const filterParams = {
    ...(params.search ? { search: params.search } : {}),
    ...(status !== "all" ? { status } : {}),
    ...(sortBy !== "createdAt" ? { sortBy } : {}),
    ...(sortOrder !== "desc" ? { sortOrder } : {}),
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tags</h1>
          <p className="mt-2 text-gray-600">
            Manage tags for organizing and filtering blog posts. {total} total.
          </p>
        </div>
        <Link
          href="/admin/tags/new"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Add Tag
        </Link>
      </div>

      <AdminTagFilters currentSearch={params.search} currentStatus={status} />

      {tags.length === 0 ? (
        <EmptyState
          title="No tags found"
          description="Create your first tag or adjust your search filters."
          actionLabel="Add Tag"
          actionHref="/admin/tags/new"
        />
      ) : (
        <>
          <TagTable
            tags={tags}
            sortBy={sortBy}
            sortOrder={sortOrder}
            searchParams={filterParams}
          />
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            basePath="/admin/tags"
            searchParams={filterParams}
          />
        </>
      )}
    </div>
  );
}
