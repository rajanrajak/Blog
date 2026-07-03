import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  searchParams?: Record<string, string | undefined>;
}

function buildHref(
  basePath: string,
  page: number,
  searchParams?: Record<string, string | undefined>,
) {
  const params = new URLSearchParams();
  if (searchParams) {
    for (const [key, value] of Object.entries(searchParams)) {
      if (value) params.set(key, value);
    }
  }
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
  searchParams,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      className="mt-8 flex flex-wrap items-center justify-center gap-2"
      aria-label="Pagination"
    >
      <Link
        href={buildHref(basePath, currentPage - 1, searchParams)}
        aria-disabled={currentPage <= 1}
        className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
          currentPage <= 1
            ? "pointer-events-none border-gray-200 text-gray-300"
            : "border-gray-300 text-gray-700 hover:bg-gray-50"
        }`}
      >
        Previous
      </Link>

      {pages.map((page) => (
        <Link
          key={page}
          href={buildHref(basePath, page, searchParams)}
          className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
            page === currentPage
              ? "bg-indigo-600 text-white"
              : "border border-gray-300 text-gray-700 hover:bg-gray-50"
          }`}
          aria-current={page === currentPage ? "page" : undefined}
        >
          {page}
        </Link>
      ))}

      <Link
        href={buildHref(basePath, currentPage + 1, searchParams)}
        aria-disabled={currentPage >= totalPages}
        className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
          currentPage >= totalPages
            ? "pointer-events-none border-gray-200 text-gray-300"
            : "border-gray-300 text-gray-700 hover:bg-gray-50"
        }`}
      >
        Next
      </Link>
    </nav>
  );
}
