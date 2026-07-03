import type { Metadata } from "next";
import AuthorCard from "@/components/AuthorCard";
import EmptyState from "@/components/EmptyState";
import { getAllAuthors } from "@/lib/queries";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Authors",
  description: "Meet the writers behind DevBlog articles.",
  alternates: { canonical: `${SITE_URL}/authors` },
};

export default async function AuthorsPage() {
  const authors = await getAllAuthors();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Authors</h1>
        <p className="mt-2 text-gray-600">
          Meet the writers sharing insights on web development, design, and productivity.
        </p>
      </header>

      {authors.length === 0 ? (
        <EmptyState
          title="No authors yet"
          description="Authors will appear here once posts are published."
          actionLabel="Browse blog"
          actionHref="/blog"
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {authors.map((author) => (
            <AuthorCard key={author.id} author={author} />
          ))}
        </div>
      )}
    </div>
  );
}
