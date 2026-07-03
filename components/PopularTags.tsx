import Link from "next/link";
import TagBadge from "@/components/TagBadge";

interface PopularTagsProps {
  tags: {
    name: string;
    slug: string;
    color?: string | null;
    _count: { posts: number };
  }[];
}

export default function PopularTags({ tags }: PopularTagsProps) {
  if (!tags.length) return null;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
        Popular Tags
      </h2>
      <ul className="mt-4 space-y-2">
        {tags.map((tag) => (
          <li key={tag.slug}>
            <Link
              href={`/tags/${tag.slug}`}
              className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 transition hover:bg-gray-50"
            >
              <TagBadge tag={tag} linked={false} prefix="" size="sm" />
              <span className="shrink-0 text-xs font-medium text-gray-500">
                {tag._count.posts}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/tags"
        className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-800"
      >
        View all tags
      </Link>
    </div>
  );
}
