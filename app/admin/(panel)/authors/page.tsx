import type { Metadata } from "next";
import Link from "next/link";
import AuthorTable from "@/components/admin/AuthorTable";
import EmptyState from "@/components/EmptyState";
import { getAllAuthorsAdmin } from "@/lib/queries";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Manage Authors",
  description: "Create, edit, and delete blog authors.",
  alternates: { canonical: `${SITE_URL}/admin/authors` },
};

export default async function AdminAuthorsPage() {
  const authors = await getAllAuthorsAdmin();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Authors</h1>
          <p className="mt-2 text-gray-600">Manage blog authors and their profiles.</p>
        </div>
        <Link
          href="/admin/authors/new"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Add Author
        </Link>
      </div>

      {authors.length === 0 ? (
        <EmptyState
          title="No authors yet"
          description="Create your first author to assign to blog posts."
          actionLabel="Add Author"
          actionHref="/admin/authors/new"
        />
      ) : (
        <AuthorTable authors={authors} />
      )}
    </div>
  );
}
