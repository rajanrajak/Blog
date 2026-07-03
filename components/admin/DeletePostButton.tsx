"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import ConfirmModal from "@/components/ConfirmModal";
import { deletePostAction } from "@/actions/post";

interface DeletePostButtonProps {
  id: number;
  title: string;
}

export default function DeletePostButton({ id, title }: DeletePostButtonProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deletePostAction(id);
      if (result.error) {
        setError(result.error);
        return;
      }
      setIsOpen(false);
      router.push("/admin/posts?toast=deleted");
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
        className="text-sm font-medium text-red-600 transition hover:text-red-800"
      >
        Delete
      </button>
      <ConfirmModal
        isOpen={isOpen}
        title="Delete post"
        message={`Are you sure you want to delete "${title}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setIsOpen(false)}
        isLoading={isPending}
      />
    </>
  );
}
