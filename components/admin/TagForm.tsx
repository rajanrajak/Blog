"use client";

import { useActionState, useState } from "react";
import type { ActionState } from "@/types";
import { createTagAction, updateTagAction } from "@/actions/tag";
import { slugify } from "@/lib/slugify";

interface TagFormProps {
  tag?: {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    color: string | null;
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

export default function TagForm({ tag }: TagFormProps) {
  const action = tag ? updateTagAction.bind(null, tag.id) : createTagAction;

  const [state, formAction, isPending] = useActionState(action, initialState);
  const [slug, setSlug] = useState(tag?.slug ?? "");
  const [color, setColor] = useState(tag?.color ?? "#6366f1");
  const isEditing = Boolean(tag);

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
            Tag Name
          </label>
          <input
            id="name"
            name="name"
            defaultValue={tag?.name}
            required
            placeholder="e.g. React"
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
            placeholder="e.g. react"
            className={inputClass}
          />
          {!isEditing && (
            <p className="mt-1 text-xs text-gray-500">
              Auto-generated from name. You can edit it.
            </p>
          )}
          <FieldError errors={state.fieldErrors?.slug} />
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          defaultValue={tag?.description ?? ""}
          placeholder="Optional description for SEO and tag pages"
          className={inputClass}
        />
        <FieldError errors={state.fieldErrors?.description} />
      </div>

      <div>
        <label htmlFor="color" className="block text-sm font-medium text-gray-700">
          Color
        </label>
        <div className="mt-1 flex items-center gap-3">
          <input
            id="color-picker"
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="h-10 w-14 cursor-pointer rounded border border-gray-300"
          />
          <input
            id="color"
            name="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            placeholder="#6366f1"
            className={inputClass}
          />
          <span
            className="inline-flex rounded-full px-3 py-1 text-sm font-medium"
            style={{
              backgroundColor: `${color}20`,
              color,
              border: `1px solid ${color}40`,
            }}
          >
            Preview
          </span>
        </div>
        <FieldError errors={state.fieldErrors?.color} />
      </div>

      <div>
        <label className="inline-flex items-center gap-2 text-sm font-medium text-gray-700">
          <input
            type="checkbox"
            name="active"
            defaultChecked={tag?.active ?? true}
            className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
          Active (visible on public pages and post tag selector)
        </label>
      </div>

      <div className="flex flex-wrap justify-end gap-3">
        <a
          href={tag ? `/admin/tags/${tag.id}` : "/admin/tags"}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
        >
          Cancel
        </a>
        {!isEditing && (
          <button
            type="submit"
            name="intent"
            value="continue"
            disabled={isPending}
            className="rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100 disabled:opacity-70"
          >
            {isPending ? "Saving..." : "Save & Continue"}
          </button>
        )}
        <button
          type="submit"
          name="intent"
          value="save"
          disabled={isPending}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-70"
        >
          {isPending ? "Saving..." : tag ? "Update Tag" : "Save Tag"}
        </button>
      </div>
    </form>
  );
}
