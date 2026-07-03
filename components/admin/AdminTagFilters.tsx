interface AdminTagFiltersProps {
  currentSearch?: string;
  currentStatus?: string;
}

export default function AdminTagFilters({
  currentSearch,
  currentStatus,
}: AdminTagFiltersProps) {
  return (
    <form
      method="get"
      className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:grid-cols-[1fr_auto_auto]"
    >
      <div>
        <label htmlFor="search" className="sr-only">
          Search tags
        </label>
        <input
          id="search"
          name="search"
          type="search"
          defaultValue={currentSearch}
          placeholder="Search by name, slug, or description..."
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label htmlFor="status" className="sr-only">
          Filter by status
        </label>
        <select
          id="status"
          name="status"
          defaultValue={currentStatus ?? "all"}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        >
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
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
