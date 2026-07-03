import TagBadge from "@/components/TagBadge";

interface TagListProps {
  tags: {
    name: string;
    slug: string;
    color?: string | null;
  }[];
  limit?: number;
  size?: "sm" | "md";
  prefix?: string;
  className?: string;
}

export default function TagList({
  tags,
  limit,
  size = "sm",
  prefix = "#",
  className = "",
}: TagListProps) {
  if (!tags.length) return null;

  const visible = limit ? tags.slice(0, limit) : tags;

  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {visible.map((tag) => (
        <TagBadge key={tag.slug} tag={tag} size={size} prefix={prefix} />
      ))}
      {limit && tags.length > limit && (
        <span className="text-xs text-gray-500">+{tags.length - limit} more</span>
      )}
    </div>
  );
}
