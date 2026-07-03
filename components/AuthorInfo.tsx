import Image from "next/image";
import Link from "next/link";
import type { Author } from "@prisma/client";

interface AuthorInfoProps {
  author: Pick<Author, "name" | "image" | "slug">;
  date: Date | string;
  size?: "sm" | "md";
  className?: string;
  linkable?: boolean;
}

function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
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

export default function AuthorInfo({
  author,
  date,
  size = "sm",
  className = "",
  linkable = true,
}: AuthorInfoProps) {
  const avatarSize = size === "md" ? "h-12 w-12" : "h-10 w-10";
  const nameClass = size === "md" ? "text-base" : "text-sm";
  const authorHref = `/authors/${author.slug}`;

  const content = (
    <>
      {author.image ? (
        <Image
          src={author.image}
          alt={`${author.name} avatar`}
          width={size === "md" ? 48 : 40}
          height={size === "md" ? 48 : 40}
          className={`${avatarSize} rounded-full object-cover ring-1 ring-gray-200 transition group-hover:ring-indigo-200`}
        />
      ) : (
        <DefaultAvatar className={avatarSize} />
      )}

      <div className="min-w-0">
        <p
          className={`truncate font-medium text-gray-900 transition group-hover:text-indigo-700 ${nameClass}`}
        >
          {author.name}
        </p>
        <time className="block text-xs text-gray-500" dateTime={new Date(date).toISOString()}>
          {formatDate(date)}
        </time>
      </div>
    </>
  );

  const sharedClass = `group inline-flex min-w-0 items-center gap-3 rounded-lg transition hover:bg-gray-50 ${className}`;

  if (linkable) {
    return (
      <Link
        href={authorHref}
        className={sharedClass}
        aria-label={`View profile of ${author.name}, published ${formatDate(date)}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <div
      className={sharedClass}
      aria-label={`Written by ${author.name} on ${formatDate(date)}`}
    >
      {content}
    </div>
  );
}
