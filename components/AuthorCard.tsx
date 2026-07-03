import Image from "next/image";
import Link from "next/link";
import type { AuthorWithCount } from "@/types";

interface AuthorCardProps {
  author: AuthorWithCount;
}

function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function DefaultAvatar() {
  return (
    <span
      className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-gray-500 ring-1 ring-gray-200"
      aria-hidden="true"
    >
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5Zm0 2c-3.34 0-10 1.68-10 5v1.25c0 .41.34.75.75.75h18.5c.41 0 .75-.34.75-.75V19c0-3.32-6.66-5-10-5Z" />
      </svg>
    </span>
  );
}

export default function AuthorCard({ author }: AuthorCardProps) {
  const postCount = author._count.posts;

  return (
    <article className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link
        href={`/authors/${author.slug}`}
        className="flex items-start gap-4"
        aria-label={`View profile of ${author.name}`}
      >
        {author.image ? (
          <Image
            src={author.image}
            alt={`${author.name} avatar`}
            width={64}
            height={64}
            className="h-16 w-16 shrink-0 rounded-full object-cover ring-1 ring-gray-200 transition group-hover:ring-indigo-200"
          />
        ) : (
          <DefaultAvatar />
        )}

        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-semibold text-gray-900 transition group-hover:text-indigo-600">
            {author.name}
          </h2>
          {author.bio && (
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-600">
              {author.bio}
            </p>
          )}
        </div>
      </Link>

      <div className="mt-4 border-t border-gray-100 pt-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-indigo-600">
            {postCount} published {postCount === 1 ? "post" : "posts"}
          </span>
          <Link
            href={`/authors/${author.slug}`}
            className="shrink-0 text-sm font-medium text-gray-700 transition group-hover:text-indigo-600"
          >
            View Profile &rarr;
          </Link>
        </div>

        {author.posts && author.posts.length > 0 && (
          <div className="mt-4 rounded-lg bg-gray-50 p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Latest published
            </p>
            <ul className="mt-2 space-y-2">
              {author.posts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block rounded-md transition hover:bg-white hover:text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <span className="line-clamp-1 text-sm font-medium text-gray-800">
                      {post.title}
                    </span>
                    <time
                      className="mt-0.5 block text-xs text-gray-500"
                      dateTime={new Date(post.createdAt).toISOString()}
                    >
                      Published {formatDate(post.createdAt)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
