import Image from "next/image";
import Link from "next/link";
import type { PostWithCategory } from "@/types";

interface BlogCardProps {
  post: PostWithCategory;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-[16/10] overflow-hidden"
      >
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <Link
          href={`/categories/${post.category.slug}`}
          className="mb-2 inline-block w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 transition hover:bg-indigo-100"
        >
          {post.category.title}
        </Link>
        <h2 className="text-lg font-semibold text-gray-900">
          <Link
            href={`/blog/${post.slug}`}
            className="transition hover:text-indigo-600"
          >
            {post.title}
          </Link>
        </h2>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
          {post.description}
        </p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-4 inline-flex w-fit items-center text-sm font-medium text-indigo-600 transition hover:text-indigo-800"
        >
          Read More
          <span
            aria-hidden="true"
            className="ml-1 transition group-hover:translate-x-1"
          >
            &rarr;
          </span>
        </Link>
      </div>
    </article>
  );
}
