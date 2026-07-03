import Link from "next/link";
import type { Author } from "@prisma/client";
import AuthorInfo from "@/components/AuthorInfo";

interface PostFooterProps {
  author: Pick<Author, "name" | "image" | "slug">;
  date: Date | string;
  href: string;
}

export default function PostFooter({ author, date, href }: PostFooterProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
      <AuthorInfo author={author} date={date} />
      <Link
        href={href}
        aria-label={`Read more from ${author.name}`}
        className="inline-flex items-center rounded-lg px-2 py-1 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50 hover:text-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        Read More
        <span aria-hidden="true" className="ml-1 transition group-hover:translate-x-1">
          &rarr;
        </span>
      </Link>
    </div>
  );
}
