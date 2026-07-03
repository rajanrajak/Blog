"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import ConfirmModal from "@/components/ConfirmModal";
import { deleteAuthorAction } from "@/actions/author";

interface DeleteAuthorButtonProps {
  id: number;
  name: string;
  postCount: number;
}

export default function DeleteAuthorButton({
  id,
  name,
  postCount,
}: DeleteAuthorButtonProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteAuthorAction(id);
      if (result.error) {
        setError(result.error);
        setIsOpen(false);
        return;
      }
      setIsOpen(false);
      router.push("/admin/authors?toast=deleted");
      router.refresh();
    });
  };

  return (
    <>
      {error && (
        <p className="text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        disabled={postCount > 0}
        className="rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50 hover:text-red-800 disabled:cursor-not-allowed disabled:text-gray-300"
        title={
          postCount > 0
            ? "Cannot delete an author that has posts"
            : "Delete author"
        }
      >
        Delete
      </button>
      <ConfirmModal
        isOpen={isOpen}
        title="Delete author"
        message={`Are you sure you want to delete "${name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setIsOpen(false)}
        isLoading={isPending}
      />
    </>
  );
}
