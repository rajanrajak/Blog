"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ConfirmModal from "@/components/ConfirmModal";
import DeleteAuthorButton from "@/components/admin/DeleteAuthorButton";
import {
  bulkActivateAuthorsAction,
  bulkDeactivateAuthorsAction,
  bulkDeleteAuthorsAction,
} from "@/actions/author";

export interface AdminAuthorRow {
  id: number;
  name: string;
  slug: string;
  active: boolean;
  updatedAt: Date | string;
  _count: { posts: number };
}

interface AuthorTableProps {
  authors: AdminAuthorRow[];
}

export default function AuthorTable({ authors }: AuthorTableProps) {
  const router = useRouter();
  const [selected, setSelected] = useState<number[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const allSelected = authors.length > 0 && selected.length === authors.length;

  const toggleAll = () => {
    setSelected(allSelected ? [] : authors.map((a) => a.id));
  };

  const toggleOne = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const runBulk = (action: (ids: number[]) => Promise<{ success?: boolean; error?: string }>) => {
    startTransition(async () => {
      setMessage(null);
      setError(null);
      const result = await action(selected);
      if (result.error && !result.success) {
        setError(result.error);
        return;
      }
      if (result.error && result.success) {
        setMessage(result.error);
      } else {
        setMessage("Bulk action completed successfully.");
      }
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
          onClick={() => runBulk(bulkActivateAuthorsAction)}
          className="rounded-lg bg-green-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-green-700 disabled:opacity-50"
        >
          Activate Selected
        </button>
        <button
          type="button"
          disabled={!selected.length || isPending}
          onClick={() => runBulk(bulkDeactivateAuthorsAction)}
          className="rounded-lg bg-amber-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-amber-700 disabled:opacity-50"
        >
          Deactivate Selected
        </button>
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
                    aria-label="Select all authors"
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                </th>
                <th className="px-4 py-3 font-semibold text-gray-700">Name</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Slug</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Posts</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Status</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Updated</th>
                <th className="px-4 py-3 text-right font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {authors.map((author) => (
                <tr key={author.id} className={selected.includes(author.id) ? "bg-indigo-50/40" : ""}>
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(author.id)}
                      onChange={() => toggleOne(author.id)}
                      aria-label={`Select ${author.name}`}
                      className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                    />
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">{author.name}</td>
                  <td className="px-4 py-3 text-gray-500">/{author.slug}</td>
                  <td className="px-4 py-3 text-gray-600">{author._count.posts}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${
                        author.active
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {author.active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    {new Date(author.updatedAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/authors/${author.slug}`}
                        className="text-sm font-medium text-gray-700 hover:text-indigo-600"
                      >
                        View
                      </Link>
                      <Link
                        href={`/admin/authors/${author.id}/edit`}
                        className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
                      >
                        Edit
                      </Link>
                      <DeleteAuthorButton
                        id={author.id}
                        name={author.name}
                        postCount={author._count.posts}
                      />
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
        title="Delete selected authors"
        message={`Delete ${selected.length} selected author(s)? Authors with posts will be skipped.`}
        onConfirm={() => runBulk(bulkDeleteAuthorsAction)}
        onCancel={() => setDeleteOpen(false)}
        isLoading={isPending}
      />
    </div>
  );
}
