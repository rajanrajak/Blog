"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";
import { tagSchema } from "@/lib/validations";
import type { ActionState } from "@/types";

function formatZodErrors(error: {
  flatten: () => { fieldErrors: Record<string, string[]> };
}) {
  return {
    fieldErrors: error.flatten().fieldErrors,
    error: "Please fix the validation errors.",
  };
}

function parseTagForm(formData: FormData) {
  const description = formData.get("description");
  const color = formData.get("color");
  return {
    name: formData.get("name"),
    slug: formData.get("slug"),
    description:
      typeof description === "string" && description.trim()
        ? description.trim()
        : undefined,
    color:
      typeof color === "string" && color.trim() ? color.trim() : undefined,
    active: formData.get("active") === "on",
  };
}

function revalidateTagPaths(slug?: string) {
  revalidatePath("/tags");
  revalidatePath("/admin/tags");
  revalidatePath("/admin/posts");
  revalidatePath("/admin/dashboard");
  revalidatePath("/blog");
  revalidatePath("/");
  if (slug) revalidatePath(`/tags/${slug}`);
}

async function findDuplicateTag(name: string, slug: string, excludeId?: number) {
  const existing = await prisma.tag.findFirst({
    where: {
      OR: [
        { name: { equals: name, mode: "insensitive" } },
        { slug },
      ],
      ...(excludeId ? { NOT: { id: excludeId } } : {}),
    },
  });

  if (!existing) return null;
  if (existing.name.toLowerCase() === name.toLowerCase()) {
    return "A tag with this name already exists.";
  }
  return "A tag with this slug already exists.";
}

export async function createTagAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = tagSchema.safeParse(parseTagForm(formData));

  if (!parsed.success) return formatZodErrors(parsed.error);

  const duplicateError = await findDuplicateTag(
    parsed.data.name,
    parsed.data.slug,
  );
  if (duplicateError) return { error: duplicateError };

  try {
    await prisma.tag.create({
      data: {
        name: parsed.data.name,
        slug: parsed.data.slug,
        description: parsed.data.description ?? null,
        color: parsed.data.color ?? "#6366f1",
        active: parsed.data.active,
      },
    });
  } catch {
    return { error: "Failed to create tag. Slug may already exist." };
  }

  revalidateTagPaths(parsed.data.slug);

  const intent = formData.get("intent");
  if (intent === "continue") {
    redirect("/admin/tags/new?toast=created");
  }
  redirect("/admin/tags?toast=created");
}

export async function updateTagAction(
  id: number,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = tagSchema.safeParse(parseTagForm(formData));

  if (!parsed.success) return formatZodErrors(parsed.error);

  const duplicateError = await findDuplicateTag(
    parsed.data.name,
    parsed.data.slug,
    id,
  );
  if (duplicateError) return { error: duplicateError };

  try {
    await prisma.tag.update({
      where: { id },
      data: {
        name: parsed.data.name,
        slug: parsed.data.slug,
        description: parsed.data.description ?? null,
        color: parsed.data.color ?? "#6366f1",
        active: parsed.data.active,
      },
    });
  } catch {
    return { error: "Failed to update tag. Slug may already exist." };
  }

  revalidateTagPaths(parsed.data.slug);
  redirect("/admin/tags?toast=updated");
}

export async function deleteTagAction(id: number): Promise<ActionState> {
  try {
    await prisma.tag.delete({ where: { id } });
  } catch {
    return { error: "Failed to delete tag." };
  }

  revalidateTagPaths();
  return { success: true };
}

export async function bulkDeleteTagsAction(ids: number[]): Promise<ActionState> {
  if (!ids.length) return { error: "No tags selected." };

  try {
    await prisma.tag.deleteMany({ where: { id: { in: ids } } });
  } catch {
    return { error: "Failed to delete selected tags." };
  }

  revalidateTagPaths();
  return { success: true };
}

export async function createTagQuickAction(
  name: string,
): Promise<{ id?: number; name?: string; slug?: string; color?: string | null; error?: string }> {
  const trimmed = name.trim();
  if (trimmed.length < 2) {
    return { error: "Tag name must be at least 2 characters." };
  }

  const slug = slugify(trimmed);
  const duplicateError = await findDuplicateTag(trimmed, slug);
  if (duplicateError) {
    const existing = await prisma.tag.findFirst({
      where: { slug },
      select: { id: true, name: true, slug: true, color: true },
    });
    if (existing) return existing;
    return { error: duplicateError };
  }

  try {
    const tag = await prisma.tag.create({
      data: {
        name: trimmed,
        slug,
        color: "#6366f1",
        active: true,
      },
      select: { id: true, name: true, slug: true, color: true },
    });
    revalidateTagPaths(slug);
    return tag;
  } catch {
    return { error: "Failed to create tag." };
  }
}
