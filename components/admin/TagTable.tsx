"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import ConfirmModal from "@/components/ConfirmModal";
import DeleteTagButton from "@/components/admin/DeleteTagButton";
import TagBadge from "@/components/TagBadge";
import { bulkDeleteTagsAction } from "@/actions/tag";
import Link from "next/link";

export interface AdminTagRow {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  color: string | null;
  active: boolean;
  createdAt: Date | string;
  _count: { posts: number };
}

interface TagTableProps {
  tags: AdminTagRow[];
  sortBy?: string;
  sortOrder?: string;
  searchParams?: Record<string, string>;
}

function sortLink(
  column: string,
  currentSortBy: string,
  currentSortOrder: string,
  baseParams: Record<string, string>,
) {
  const nextOrder =
    currentSortBy === column && currentSortOrder === "asc" ? "desc" : "asc";
  const params = new URLSearchParams({ ...baseParams, sortBy: column, sortOrder: nextOrder });
  return `?${params.toString()}`;
}

export default function TagTable({
  tags,
  sortBy = "createdAt",
  sortOrder = "desc",
  searchParams = {},
}: TagTableProps) {
  const router = useRouter();
  const [selected, setSelected] = useState<number[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const allSelected = tags.length > 0 && selected.length === tags.length;
  const baseParams = { ...searchParams };
  delete baseParams.page;

  const toggleAll = () => {
    setSelected(allSelected ? [] : tags.map((tag) => tag.id));
  };

  const toggleOne = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const runBulkDelete = () => {
    startTransition(async () => {
      setMessage(null);
      setError(null);
      const result = await bulkDeleteTagsAction(selected);
      if (result.error && !result.success) {
        setError(result.error);
        return;
      }
      setMessage("Selected tags deleted successfully.");
      setSelected([]);
      setDeleteOpen(false);
      router.refresh();
    });
  };

  return (
    <div className="space-y-4">
      {(message || error) && (
        <div
          className={`rounded-lg border px-4 py-3 text-sm ${
            error && !message
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-green-200 bg-green-50 text-green-700"
          }`}
          role="alert"
        >
          {error && !message ? error : message}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={!selected.length || isPending}
          onClick={() => setDeleteOpen(true)}
          className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:opacity-50"
        >
          Delete Selected
        </button>
        {selected.length > 0 && (
          <span className="text-sm text-gray-500">{selected.length} selected</span>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100 text-sm">
            <thead className="bg-gray-50">
              <tr className="text-left">
                <th className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    aria-label="Select all tags"
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                </th>
                <th className="px-4 py-3 font-semibold text-gray-700">
                  <Link href={sortLink("name", sortBy, sortOrder, baseParams)} className="hover:text-indigo-600">
                    Name {sortBy === "name" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                  </Link>
                </th>
                <th className="px-4 py-3 font-semibold text-gray-700">Slug</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Description</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Color</th>
                <th className="px-4 py-3 font-semibold text-gray-700">
                  <Link href={sortLink("posts", sortBy, sortOrder, baseParams)} className="hover:text-indigo-600">
                    Posts {sortBy === "posts" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                  </Link>
                </th>
                <th className="px-4 py-3 font-semibold text-gray-700">Status</th>
                <th className="px-4 py-3 font-semibold text-gray-700">
                  <Link href={sortLink("createdAt", sortBy, sortOrder, baseParams)} className="hover:text-indigo-600">
                    Created {sortBy === "createdAt" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                  </Link>
                </th>
                <th className="px-4 py-3 text-right font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tags.map((tag) => (
                <tr key={tag.id} className={selected.includes(tag.id) ? "bg-indigo-50/40" : ""}>
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(tag.id)}
                      onChange={() => toggleOne(tag.id)}
                      aria-label={`Select ${tag.name}`}
                      className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                    />
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">{tag.name}</td>
                  <td className="px-4 py-3 text-gray-500">/{tag.slug}</td>
                  <td className="max-w-xs truncate px-4 py-3 text-gray-500">
                    {tag.description || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <TagBadge tag={tag} linked={false} prefix="" size="sm" />
                  </td>
                  <td className="px-4 py-3 text-gray-600">{tag._count.posts}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${
                        tag.active
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {tag.active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    {new Date(tag.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/admin/tags/${tag.id}`}
                        className="text-sm font-medium text-gray-700 hover:text-indigo-600"
                      >
                        View
                      </Link>
                      <Link
                        href={`/admin/tags/${tag.id}/edit`}
                        className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
                      >
                        Edit
                      </Link>
                      <DeleteTagButton id={tag.id} name={tag.name} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        isOpen={deleteOpen}
        title="Delete selected tags"
        message={`Delete ${selected.length} selected tag(s)? Posts will keep their other tags.`}
        onConfirm={runBulkDelete}
        onCancel={() => setDeleteOpen(false)}
        isLoading={isPending}
      />
    </div>
  );
}
