"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { promptWorkspaceSchema } from "@/lib/validations";
import type { ActionState } from "@/types";

function formatZodErrors(error: {
  flatten: () => { fieldErrors: Record<string, string[]> };
}) {
  return {
    fieldErrors: error.flatten().fieldErrors,
    error: "Please fix the validation errors.",
  };
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

function parseTags(raw: string | null | undefined): string[] {
  if (!raw?.trim()) return [];
  return raw
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
}

async function uniqueSlug(base: string): Promise<string> {
  let slug = slugify(base);
  let attempt = 0;

  while (true) {
    const candidate = attempt === 0 ? slug : `${slug}-${attempt}`;
    const existing = await prisma.prompt.findUnique({ where: { slug: candidate } });
    if (!existing) return candidate;
    attempt++;
  }
}

export async function createPromptAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = promptWorkspaceSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    content: formData.get("content"),
    categoryId: formData.get("categoryId"),
    platform: formData.get("platform"),
    tags: formData.get("tags"),
  });

  if (!parsed.success) return formatZodErrors(parsed.error);

  const slug = await uniqueSlug(parsed.data.title);
  const tags = parseTags(formData.get("tags") as string | null);

  let createdSlug: string;

  try {
    const prompt = await prisma.prompt.create({
      data: {
        title: parsed.data.title,
        slug,
        description: parsed.data.description,
        content: parsed.data.content,
        platform: parsed.data.platform,
        categoryId: parsed.data.categoryId,
        tags,
      },
    });
    createdSlug = prompt.slug;
  } catch {
    return { error: "Failed to create prompt. Please try again." };
  }

  revalidatePath("/prompts");
  revalidatePath("/workspace");
  redirect(`/prompts/${createdSlug}?toast=created`);
}
