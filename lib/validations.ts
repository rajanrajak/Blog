import { z } from "zod";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const aiPlatformEnum = z.enum(["CHATGPT", "CLAUDE", "COPILOT", "CURSOR"]);

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export const categorySchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters."),
  slug: z
    .string()
    .min(2, "Slug must be at least 2 characters.")
    .regex(slugRegex, "Slug must be lowercase with hyphens only."),
  description: z.string().min(10, "Description must be at least 10 characters."),
});

export const postSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters."),
  slug: z
    .string()
    .min(2, "Slug must be at least 2 characters.")
    .regex(slugRegex, "Slug must be lowercase with hyphens only."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  content: z.string().min(20, "Content must be at least 20 characters."),
  image: z.string().url("Please enter a valid image URL."),
  categoryId: z.coerce.number().int().positive("Please select a category."),
  authorId: z.coerce.number().int().positive("Please select an author."),
  published: z.coerce.boolean(),
});

export const authorSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  slug: z
    .string()
    .min(2, "Slug must be at least 2 characters.")
    .regex(slugRegex, "Slug must be lowercase with hyphens only."),
  bio: z.string().optional(),
  image: z
    .string()
    .optional()
    .refine(
      (val) => !val?.trim() || z.string().url().safeParse(val.trim()).success,
      "Please enter a valid image URL.",
    ),
  active: z.coerce.boolean(),
});

const hexColorRegex = /^#([0-9A-Fa-f]{6})$/;

export const tagSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  slug: z
    .string()
    .min(2, "Slug must be at least 2 characters.")
    .regex(slugRegex, "Slug must be lowercase with hyphens only."),
  description: z.string().optional(),
  color: z
    .string()
    .optional()
    .refine(
      (val) => !val?.trim() || hexColorRegex.test(val.trim()),
      "Color must be a valid hex code (e.g. #6366f1).",
    ),
  active: z.coerce.boolean(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;
export type PostInput = z.infer<typeof postSchema>;
export type AuthorInput = z.infer<typeof authorSchema>;
export type TagInput = z.infer<typeof tagSchema>;

export const promptWorkspaceSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  content: z.string().min(20, "Prompt content must be at least 20 characters."),
  categoryId: z.coerce.number().int().positive("Please select a category."),
  platform: aiPlatformEnum,
  tags: z.string().optional(),
});

export type PromptWorkspaceInput = z.infer<typeof promptWorkspaceSchema>;
