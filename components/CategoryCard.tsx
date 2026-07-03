import Link from "next/link";
import type { CategoryWithCount } from "@/types";

interface CategoryCardProps {
  category: CategoryWithCount;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const postCount = category._count.posts;

  return (
    <article className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <h2 className="text-xl font-semibold text-gray-900">
        <Link
          href={`/categories/${category.slug}`}
          className="transition hover:text-indigo-600"
        >
          {category.title}
        </Link>
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">
        {category.description}
      </p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm font-medium text-indigo-600">
          {postCount} {postCount === 1 ? "post" : "posts"}
        </span>
        <Link
          href={`/categories/${category.slug}`}
          className="text-sm font-medium text-gray-700 transition group-hover:text-indigo-600"
        >
          View Category &rarr;
        </Link>
      </div>
    </article>
  );
}
