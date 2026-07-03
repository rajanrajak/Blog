"use client";

import { useActionState } from "react";
import type { ActionState } from "@/types";
import { createPostAction, updatePostAction } from "@/actions/post";
import TagSelector, { type TagOption } from "@/components/admin/TagSelector";

interface CategoryOption {
  id: number;
  title: string;
}

interface AuthorOption {
  id: number;
  name: string;
}

interface PostFormProps {
  categories: CategoryOption[];
  authors: AuthorOption[];
  tags: TagOption[];
  post?: {
    id: number;
    title: string;
    slug: string;
    description: string;
    content: string;
    image: string;
    categoryId: number;
    authorId: number;
    published: boolean;
    tags?: { id: number }[];
  };
}

const initialState: ActionState = {};

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;
  return <p className="mt-1 text-sm text-red-600">{errors[0]}</p>;
}

export default function PostForm({ categories, authors, tags, post }: PostFormProps) {
  const action = post
    ? updatePostAction.bind(null, post.id)
    : createPostAction;

  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-5">
      {state.error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            Title
          </label>
          <input
            id="title"
            name="title"
            defaultValue={post?.title}
            required
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <FieldError errors={state.fieldErrors?.title} />
        </div>

        <div>
          <label htmlFor="slug" className="block text-sm font-medium text-gray-700">
            Slug
          </label>
          <input
            id="slug"
            name="slug"
            defaultValue={post?.slug}
            required
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <FieldError errors={state.fieldErrors?.slug} />
        </div>

        <div>
          <label htmlFor="categoryId" className="block text-sm font-medium text-gray-700">
            Category
          </label>
          <select
            id="categoryId"
            name="categoryId"
            defaultValue={post?.categoryId}
            required
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.title}
              </option>
            ))}
          </select>
          <FieldError errors={state.fieldErrors?.categoryId} />
        </div>

        <div>
          <label htmlFor="authorId" className="block text-sm font-medium text-gray-700">
            Author
          </label>
          <select
            id="authorId"
            name="authorId"
            defaultValue={post?.authorId}
            required
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            {authors.map((author) => (
              <option key={author.id} value={author.id}>
                {author.name}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-gray-500">
            <a href="/admin/authors/new" className="font-medium text-indigo-600 hover:text-indigo-800">
              + Create new author
            </a>
          </p>
          <FieldError errors={state.fieldErrors?.authorId} />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Tags</label>
          <div className="mt-1">
            <TagSelector
              tags={tags}
              selectedIds={post?.tags?.map((tag) => tag.id) ?? []}
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="image" className="block text-sm font-medium text-gray-700">
            Image URL
          </label>
          <input
            id="image"
            name="image"
            type="url"
            defaultValue={post?.image}
            required
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <FieldError errors={state.fieldErrors?.image} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            defaultValue={post?.description}
            required
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <FieldError errors={state.fieldErrors?.description} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="content" className="block text-sm font-medium text-gray-700">
            Content
          </label>
          <textarea
            id="content"
            name="content"
            rows={10}
            defaultValue={post?.content}
            required
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <FieldError errors={state.fieldErrors?.content} />
        </div>

        <div className="sm:col-span-2">
          <label className="inline-flex items-center gap-2 text-sm font-medium text-gray-700">
            <input
              type="checkbox"
              name="published"
              defaultChecked={post?.published ?? false}
              className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            Published
          </label>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <a
          href="/admin/posts"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
        >
          Cancel
        </a>
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-70"
        >
          {isPending ? "Saving..." : post ? "Update Post" : "Create Post"}
        </button>
      </div>
    </form>
  );
}
