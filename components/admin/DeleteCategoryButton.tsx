"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import ConfirmModal from "@/components/ConfirmModal";
import { deleteCategoryAction } from "@/actions/category";

interface DeleteCategoryButtonProps {
  id: number;
  title: string;
  postCount: number;
}

export default function DeleteCategoryButton({
  id,
  title,
  postCount,
}: DeleteCategoryButtonProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteCategoryAction(id);
      if (result.error) {
        setError(result.error);
        setIsOpen(false);
        return;
      }
      setIsOpen(false);
      router.push("/admin/categories?toast=deleted");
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
        className="text-sm font-medium text-red-600 transition hover:text-red-800 disabled:cursor-not-allowed disabled:text-gray-300"
        title={
          postCount > 0
            ? "Cannot delete a category that contains posts"
            : "Delete category"
        }
      >
        Delete
      </button>
      <ConfirmModal
        isOpen={isOpen}
        title="Delete category"
        message={`Are you sure you want to delete "${title}"?`}
        onConfirm={handleDelete}
        onCancel={() => setIsOpen(false)}
        isLoading={isPending}
      />
    </>
  );
}
