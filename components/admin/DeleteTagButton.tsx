"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import ConfirmModal from "@/components/ConfirmModal";
import { deleteTagAction } from "@/actions/tag";

interface DeleteTagButtonProps {
  id: number;
  name: string;
}

export default function DeleteTagButton({ id, name }: DeleteTagButtonProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteTagAction(id);
      if (result.error) {
        setError(result.error);
        setIsOpen(false);
        return;
      }
      setIsOpen(false);
      router.push("/admin/tags?toast=deleted");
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
        className="rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50 hover:text-red-800"
      >
        Delete
      </button>
      <ConfirmModal
        isOpen={isOpen}
        title="Delete tag"
        message={`Are you sure you want to delete "${name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setIsOpen(false)}
        isLoading={isPending}
      />
    </>
  );
}
