import type { Metadata } from "next";
import AuthorCard from "@/components/AuthorCard";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import { getAuthorsPaginated } from "@/lib/queries";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Authors",
  description: "Meet the writers behind DevBlog articles.",
  alternates: { canonical: `${SITE_URL}/authors` },
};

interface AuthorsPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function AuthorsPage({ searchParams }: AuthorsPageProps) {
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);
  const { authors, total, totalPages } = await getAuthorsPaginated(page);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Authors</h1>
        <p className="mt-2 text-gray-600">
          {total} {total === 1 ? "author" : "authors"} sharing insights on web development, design, and productivity.
        </p>
      </header>

      {authors.length === 0 ? (
        <EmptyState
          title="No authors yet"
          description="Authors will appear here once they are created and activated."
          actionLabel="Browse blog"
          actionHref="/blog"
        />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {authors.map((author) => (
              <AuthorCard key={author.id} author={author} />
            ))}
          </div>
          <Pagination currentPage={page} totalPages={totalPages} basePath="/authors" />
        </>
      )}
    </div>
  );
}
