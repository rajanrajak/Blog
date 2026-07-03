"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { authorSchema } from "@/lib/validations";
import type { ActionState } from "@/types";

function formatZodErrors(error: {
  flatten: () => { fieldErrors: Record<string, string[]> };
}) {
  return {
    fieldErrors: error.flatten().fieldErrors,
    error: "Please fix the validation errors.",
  };
}

function parseAuthorForm(formData: FormData) {
  const image = formData.get("image");
  return {
    name: formData.get("name"),
    slug: formData.get("slug"),
    bio: formData.get("bio"),
    image: typeof image === "string" && image.trim() ? image.trim() : undefined,
    active: formData.get("active") === "on",
  };
}

function revalidateAuthorPaths(slug?: string) {
  revalidatePath("/authors");
  revalidatePath("/admin/authors");
  revalidatePath("/admin/posts");
  revalidatePath("/admin/dashboard");
  revalidatePath("/blog");
  if (slug) revalidatePath(`/authors/${slug}`);
}

export async function createAuthorAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = authorSchema.safeParse(parseAuthorForm(formData));

  if (!parsed.success) return formatZodErrors(parsed.error);

  try {
    await prisma.author.create({
      data: {
        name: parsed.data.name,
        slug: parsed.data.slug,
        bio: parsed.data.bio?.trim() || null,
        image: parsed.data.image ?? null,
        active: parsed.data.active,
      },
    });
  } catch {
    return { error: "Failed to create author. Slug may already exist." };
  }

  revalidateAuthorPaths(parsed.data.slug);
  redirect("/admin/authors?toast=created");
}

export async function updateAuthorAction(
  id: number,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = authorSchema.safeParse(parseAuthorForm(formData));

  if (!parsed.success) return formatZodErrors(parsed.error);

  try {
    await prisma.author.update({
      where: { id },
      data: {
        name: parsed.data.name,
        slug: parsed.data.slug,
        bio: parsed.data.bio?.trim() || null,
        image: parsed.data.image ?? null,
        active: parsed.data.active,
      },
    });
  } catch {
    return { error: "Failed to update author. Slug may already exist." };
  }

  revalidateAuthorPaths(parsed.data.slug);
  redirect("/admin/authors?toast=updated");
}

export async function deleteAuthorAction(id: number): Promise<ActionState> {
  const postCount = await prisma.post.count({ where: { authorId: id } });

  if (postCount > 0) {
    return {
      error:
        "Cannot delete an author that has posts. Reassign or delete posts first.",
    };
  }

  try {
    await prisma.author.delete({ where: { id } });
  } catch {
    return { error: "Failed to delete author." };
  }

  revalidateAuthorPaths();
  return { success: true };
}

export async function bulkActivateAuthorsAction(ids: number[]): Promise<ActionState> {
  if (!ids.length) return { error: "No authors selected." };

  try {
    await prisma.author.updateMany({
      where: { id: { in: ids } },
      data: { active: true },
    });
  } catch {
    return { error: "Failed to activate selected authors." };
  }

  revalidateAuthorPaths();
  return { success: true };
}

export async function bulkDeactivateAuthorsAction(ids: number[]): Promise<ActionState> {
  if (!ids.length) return { error: "No authors selected." };

  try {
    await prisma.author.updateMany({
      where: { id: { in: ids } },
      data: { active: false },
    });
  } catch {
    return { error: "Failed to deactivate selected authors." };
  }

  revalidateAuthorPaths();
  return { success: true };
}

export async function bulkDeleteAuthorsAction(ids: number[]): Promise<ActionState> {
  if (!ids.length) return { error: "No authors selected." };

  const withPosts = await prisma.author.findMany({
    where: { id: { in: ids }, posts: { some: {} } },
    select: { id: true, name: true },
  });

  const blockedIds = new Set(withPosts.map((a) => a.id));
  const deletableIds = ids.filter((id) => !blockedIds.has(id));

  if (!deletableIds.length) {
    return {
      error: "Selected authors have posts and cannot be deleted. Reassign posts first.",
    };
  }

  try {
    await prisma.author.deleteMany({ where: { id: { in: deletableIds } } });
  } catch {
    return { error: "Failed to delete selected authors." };
  }

  revalidateAuthorPaths();

  if (blockedIds.size > 0) {
    return {
      success: true,
      error: `Deleted ${deletableIds.length} author(s). ${blockedIds.size} skipped because they have posts.`,
    };
  }

  return { success: true };
}
