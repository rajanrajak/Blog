import type { Category, Post, Prompt, AIPlatform } from "@prisma/client";

export type PostWithCategory = Post & {
  category: Category;
};

export type PromptWithCategory = Prompt & {
  category: Category;
};

export type CategoryWithCount = Category & {
  _count: {
    posts: number;
    prompts?: number;
  };
};

export type ActionState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

export type { AIPlatform };
