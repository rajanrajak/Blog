import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCard from "@/components/BlogCard";
import EmptyState from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import { getAuthorBySlug, getPostsByAuthorSlug } from "@/lib/queries";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

function DefaultAvatar({ className }: { className: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-gray-100 text-gray-500 ring-1 ring-gray-200 ${className}`}
      aria-hidden="true"
    >
      <svg className="h-1/2 w-1/2" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5Zm0 2c-3.34 0-10 1.68-10 5v1.25c0 .41.34.75.75.75h18.5c.41 0 .75-.34.75-.75V19c0-3.32-6.66-5-10-5Z" />
      </svg>
    </span>
  );
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);

  if (!author) {
    return { title: "Author Not Found" };
  }

  const url = `${SITE_URL}/authors/${author.slug}`;

  return {
    title: author.name,
    description: author.bio ?? `Articles by ${author.name} on DevBlog.`,
    alternates: { canonical: url },
    openGraph: {
      title: author.name,
      description: author.bio ?? `Articles by ${author.name}`,
      url,
      ...(author.image ? { images: [{ url: author.image }] } : {}),
    },
  };
}

export default async function AuthorPage({ params, searchParams }: AuthorPageProps) {
  const { slug } = await params;
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);

  const author = await getAuthorBySlug(slug);
  if (!author) notFound();

  const { posts, totalPages } = await getPostsByAuthorSlug(slug, page);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/authors"
        className="inline-flex items-center text-sm font-medium text-indigo-600 transition hover:text-indigo-800"
      >
        &larr; All Authors
      </Link>

      <header className="mt-6 flex flex-col gap-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        {author.image ? (
          <Image
            src={author.image}
            alt={`${author.name} avatar`}
            width={96}
            height={96}
            className="h-24 w-24 shrink-0 rounded-full object-cover ring-2 ring-indigo-100"
          />
        ) : (
          <DefaultAvatar className="h-24 w-24 shrink-0" />
        )}

        <div>
          <p className="text-sm font-medium text-indigo-600">Author</p>
          <h1 className="mt-1 text-3xl font-bold text-gray-900">{author.name}</h1>
          {author.bio && (
            <p className="mt-2 max-w-2xl text-gray-600">{author.bio}</p>
          )}
          <p className="mt-3 text-sm text-gray-500">
            {author._count.posts} published {author._count.posts === 1 ? "post" : "posts"}
          </p>
        </div>
      </header>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-gray-900">Articles by {author.name}</h2>

        {posts.length === 0 ? (
          <div className="mt-6">
            <EmptyState
              title="No published posts yet"
              description="This author has not published any articles yet."
              actionLabel="Browse all posts"
              actionHref="/blog"
            />
          </div>
        ) : (
          <>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              basePath={`/authors/${slug}`}
            />
          </>
        )}
      </section>
    </div>
  );
}
