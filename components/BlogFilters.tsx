interface BlogFiltersProps {
  categories: { slug: string; title: string }[];
  tags?: { slug: string; name: string }[];
  currentSearch?: string;
  currentCategory?: string;
  currentTag?: string;
}

export default function BlogFilters({
  categories,
  tags = [],
  currentSearch,
  currentCategory,
  currentTag,
}: BlogFiltersProps) {
  return (
    <form
      method="get"
      className="mb-8 grid gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:grid-cols-[1fr_auto_auto_auto]"
    >
      <div>
        <label htmlFor="search" className="sr-only">
          Search posts
        </label>
        <input
          id="search"
          name="search"
          type="search"
          defaultValue={currentSearch}
          placeholder="Search posts..."
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label htmlFor="category" className="sr-only">
          Filter by category
        </label>
        <select
          id="category"
          name="category"
          defaultValue={currentCategory ?? ""}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.title}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="tag" className="sr-only">
          Filter by tag
        </label>
        <select
          id="tag"
          name="tag"
          defaultValue={currentTag ?? ""}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        >
          <option value="">All tags</option>
          {tags.map((tag) => (
            <option key={tag.slug} value={tag.slug}>
              {tag.name}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        Apply
      </button>
    </form>
  );
}
