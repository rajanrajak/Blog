"use client";

import { useActionState, useState } from "react";
import type { ActionState } from "@/types";
import { createAuthorAction, updateAuthorAction } from "@/actions/author";
import { slugify } from "@/lib/slugify";

interface AuthorFormProps {
  author?: {
    id: number;
    name: string;
    slug: string;
    bio: string | null;
    image: string | null;
    active: boolean;
  };
}

const initialState: ActionState = {};

const inputClass =
  "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500";

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;
  return <p className="mt-1 text-sm text-red-600">{errors[0]}</p>;
}

export default function AuthorForm({ author }: AuthorFormProps) {
  const action = author
    ? updateAuthorAction.bind(null, author.id)
    : createAuthorAction;

  const [state, formAction, isPending] = useActionState(action, initialState);
  const [slug, setSlug] = useState(author?.slug ?? "");
  const isEditing = Boolean(author);

  const handleNameChange = (value: string) => {
    if (!isEditing) {
      setSlug(slugify(value));
    }
  };

  return (
    <form action={formAction} className="space-y-5">
      {state.error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            id="name"
            name="name"
            defaultValue={author?.name}
            required
            placeholder="e.g. Rajanrajak"
            onChange={(e) => handleNameChange(e.target.value)}
            className={inputClass}
          />
          <FieldError errors={state.fieldErrors?.name} />
        </div>

        <div>
          <label htmlFor="slug" className="block text-sm font-medium text-gray-700">
            Slug
          </label>
          <input
            id="slug"
            name="slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            required
            placeholder="e.g. rajanrajak"
            className={inputClass}
          />
          {!isEditing && (
            <p className="mt-1 text-xs text-gray-500">Auto-generated from name. You can edit it.</p>
          )}
          <FieldError errors={state.fieldErrors?.slug} />
        </div>
      </div>

      <div>
        <label htmlFor="bio" className="block text-sm font-medium text-gray-700">
          Bio
        </label>
        <textarea
          id="bio"
          name="bio"
          rows={4}
          defaultValue={author?.bio ?? ""}
          placeholder="Short author biography"
          className={inputClass}
        />
        <FieldError errors={state.fieldErrors?.bio} />
      </div>

      <div>
        <label htmlFor="image" className="block text-sm font-medium text-gray-700">
          Avatar URL
        </label>
        <input
          id="image"
          name="image"
          type="url"
          defaultValue={author?.image ?? ""}
          placeholder="https://example.com/avatar.png (optional)"
          className={inputClass}
        />
        <p className="mt-1 text-xs text-gray-500">
          Leave empty to use the default profile icon.
        </p>
        <FieldError errors={state.fieldErrors?.image} />
      </div>

      <div>
        <label className="inline-flex items-center gap-2 text-sm font-medium text-gray-700">
          <input
            type="checkbox"
            name="active"
            defaultChecked={author?.active ?? true}
            className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
          Active (visible on public author pages and post author dropdown)
        </label>
      </div>

      <div className="flex justify-end gap-3">
        <a
          href="/admin/authors"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
        >
          Cancel
        </a>
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-70"
        >
          {isPending ? "Saving..." : author ? "Update Author" : "Create Author"}
        </button>
      </div>
    </form>
  );
}
