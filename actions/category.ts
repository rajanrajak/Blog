"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { categorySchema } from "@/lib/validations";
import type { ActionState } from "@/types";

function formatZodErrors(error: {
  flatten: () => { fieldErrors: Record<string, string[]> };
}) {
  return {
    fieldErrors: error.flatten().fieldErrors,
    error: "Please fix the validation errors.",
  };
}

export async function createCategoryAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = categorySchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    description: formData.get("description"),
  });

  if (!parsed.success) return formatZodErrors(parsed.error);

  try {
    await prisma.category.create({ data: parsed.data });
  } catch {
    return { error: "Failed to create category. Slug may already exist." };
  }

  revalidatePath("/");
  revalidatePath("/categories");
  revalidatePath("/admin/categories");
  revalidatePath("/admin/dashboard");
  redirect("/admin/categories?toast=created");
}

export async function updateCategoryAction(
  id: number,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = categorySchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    description: formData.get("description"),
  });

  if (!parsed.success) return formatZodErrors(parsed.error);

  try {
    await prisma.category.update({
      where: { id },
      data: parsed.data,
    });
  } catch {
    return { error: "Failed to update category. Slug may already exist." };
  }

  revalidatePath("/");
  revalidatePath("/categories");
  revalidatePath(`/categories/${parsed.data.slug}`);
  revalidatePath("/admin/categories");
  revalidatePath("/admin/dashboard");
  redirect("/admin/categories?toast=updated");
}

export async function deleteCategoryAction(id: number): Promise<ActionState> {
  const postCount = await prisma.post.count({ where: { categoryId: id } });

  if (postCount > 0) {
    return {
      error:
        "Cannot delete a category that contains posts. Reassign or delete posts first.",
    };
  }

  try {
    await prisma.category.delete({ where: { id } });
  } catch {
    return { error: "Failed to delete category." };
  }

  revalidatePath("/");
  revalidatePath("/categories");
  revalidatePath("/admin/categories");
  revalidatePath("/admin/dashboard");
  return { success: true };
}
