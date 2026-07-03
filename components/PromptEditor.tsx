"use client";

import { useActionState, useState } from "react";
import type { AIPlatform } from "@prisma/client";
import { createPromptAction } from "@/actions/prompt";
import AIPlatformSelector from "@/components/AIPlatformSelector";
import type { ActionState } from "@/types";

interface CategoryOption {
  id: number;
  title: string;
}

interface PromptEditorProps {
  categories: CategoryOption[];
}

const initialState: ActionState = {};

const inputClass =
  "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white";

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;
  return <p className="mt-1 text-sm text-red-600">{errors[0]}</p>;
}

export default function PromptEditor({ categories }: PromptEditorProps) {
  const [platform, setPlatform] = useState<AIPlatform>("CHATGPT");
  const [state, formAction, isPending] = useActionState(createPromptAction, initialState);

  return (
    <form action={formAction} className="space-y-8">
      {state.error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {state.error}
        </div>
      )}

      <AIPlatformSelector value={platform} onChange={setPlatform} />

      <div className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
            Prompt Title
          </label>
          <input
            id="title"
            name="title"
            required
            placeholder="e.g. Code Review Assistant"
            className={inputClass}
          />
          <FieldError errors={state.fieldErrors?.title} />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
            Prompt Description
          </label>
          <input
            id="description"
            name="description"
            required
            placeholder="Short summary of what this prompt does"
            className={inputClass}
          />
          <FieldError errors={state.fieldErrors?.description} />
        </div>

        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
            Prompt Content
          </label>
          <textarea
            id="content"
            name="content"
            required
            rows={12}
            placeholder="Write your full prompt here..."
            className={inputClass}
          />
          <FieldError errors={state.fieldErrors?.content} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="categoryId" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
              Category
            </label>
            <select id="categoryId" name="categoryId" required className={inputClass}>
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.title}
                </option>
              ))}
            </select>
            <FieldError errors={state.fieldErrors?.categoryId} />
          </div>

          <div>
            <label htmlFor="tags" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
              Tags
            </label>
            <input
              id="tags"
              name="tags"
              placeholder="coding, review, typescript"
              className={inputClass}
            />
            <p className="mt-1 text-xs text-gray-500">Comma-separated</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-70"
        >
          {isPending ? "Creating..." : "Create Prompt"}
        </button>
      </div>
    </form>
  );
}
