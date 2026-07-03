"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { postSchema } from "@/lib/validations";
import type { ActionState } from "@/types";

function formatZodErrors(error: {
  flatten: () => { fieldErrors: Record<string, string[]> };
}) {
  return {
    fieldErrors: error.flatten().fieldErrors,
    error: "Please fix the validation errors.",
  };
}

function parseTagIds(formData: FormData): number[] {
  return formData
    .getAll("tagIds")
    .map((value) => Number(value))
    .filter((id) => Number.isInteger(id) && id > 0);
}

function revalidatePostPaths(slug?: string) {
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/categories");
  revalidatePath("/authors");
  revalidatePath("/tags");
  revalidatePath("/admin/posts");
  revalidatePath("/admin/dashboard");
  if (slug) revalidatePath(`/blog/${slug}`);
}

export async function createPostAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = postSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    content: formData.get("content"),
    image: formData.get("image"),
    categoryId: formData.get("categoryId"),
    authorId: formData.get("authorId"),
    published: formData.get("published") === "on",
  });

  if (!parsed.success) return formatZodErrors(parsed.error);

  const tagIds = parseTagIds(formData);
  const { categoryId, authorId, published, ...rest } = parsed.data;

  try {
    await prisma.post.create({
      data: {
        ...rest,
        categoryId,
        authorId,
        published,
        tags: tagIds.length
          ? { connect: tagIds.map((id) => ({ id })) }
          : undefined,
      },
    });
  } catch {
    return { error: "Failed to create post. Slug may already exist." };
  }

  revalidatePostPaths(parsed.data.slug);
  redirect("/admin/posts?toast=created");
}

export async function updatePostAction(
  id: number,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = postSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    content: formData.get("content"),
    image: formData.get("image"),
    categoryId: formData.get("categoryId"),
    authorId: formData.get("authorId"),
    published: formData.get("published") === "on",
  });

  if (!parsed.success) return formatZodErrors(parsed.error);

  const tagIds = parseTagIds(formData);
  const { categoryId, authorId, published, ...rest } = parsed.data;

  try {
    await prisma.post.update({
      where: { id },
      data: {
        ...rest,
        categoryId,
        authorId,
        published,
        tags: { set: tagIds.map((tagId) => ({ id: tagId })) },
      },
    });
  } catch {
    return { error: "Failed to update post. Slug may already exist." };
  }

  revalidatePostPaths(parsed.data.slug);
  redirect("/admin/posts?toast=updated");
}

export async function deletePostAction(id: number): Promise<ActionState> {
  try {
    await prisma.post.delete({ where: { id } });
  } catch {
    return { error: "Failed to delete post." };
  }

  revalidatePostPaths();
  return { success: true };
}
