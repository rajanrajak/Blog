import type { Author, Category, Post, Prompt, Tag, AIPlatform } from "@prisma/client";

export type PostWithCategory = Post & {
  category: Category;
  author: Author;
  tags?: Tag[];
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

export type AuthorWithCount = Author & {
  _count: {
    posts: number;
  };
  posts?: (Pick<Post, "title" | "slug" | "createdAt"> & {
    category?: Pick<Category, "title">;
  })[];
};

export type AuthorPublication = {
  title: string;
  slug: string;
  createdAt: Date;
  category: { title: string };
};

export type AuthorWithPublications = AuthorWithCount & {
  posts: AuthorPublication[];
};

export type TagWithCount = Tag & {
  _count: {
    posts: number;
  };
};

export type ActionState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

export type { AIPlatform };
