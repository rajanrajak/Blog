import Link from "next/link";

interface TagBadgeProps {
  tag: {
    name: string;
    slug: string;
    color?: string | null;
  };
  size?: "sm" | "md";
  linked?: boolean;
  prefix?: string;
}

export default function TagBadge({
  tag,
  size = "sm",
  linked = true,
  prefix = "",
}: TagBadgeProps) {
  const color = tag.color || "#6366f1";
  const sizeClass =
    size === "md"
      ? "px-3 py-1 text-sm"
      : "px-2 py-0.5 text-xs";

  const className = `inline-flex items-center rounded-full font-medium transition hover:opacity-90 ${sizeClass}`;

  const style = {
    backgroundColor: `${color}20`,
    color,
    border: `1px solid ${color}40`,
  };

  const label = `${prefix}${tag.name}`;

  if (!linked) {
    return (
      <span className={className} style={style}>
        {label}
      </span>
    );
  }

  return (
    <Link href={`/tags/${tag.slug}`} className={className} style={style}>
      {label}
    </Link>
  );
}
