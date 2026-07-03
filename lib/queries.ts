import { Prisma, AIPlatform } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { POSTS_PER_PAGE, PROMPTS_PER_PAGE, AUTHORS_PER_PAGE } from "@/lib/constants";

const publishedPostFilter: Prisma.PostWhereInput = { published: true };

export async function getPublishedPosts(options?: {
  page?: number;
  search?: string;
  categorySlug?: string;
}) {
  const page = Math.max(1, options?.page ?? 1);
  const search = options?.search?.trim();
  const categorySlug = options?.categorySlug;

  const where: Prisma.PostWhereInput = {
    ...publishedPostFilter,
    ...(search
      ? {
          OR: [
            { title: { contains: search, mode: "insensitive" } },
            { description: { contains: search, mode: "insensitive" } },
          ],
        }
      : {}),
    ...(categorySlug ? { category: { slug: categorySlug } } : {}),
  };

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where,
      include: { category: true, author: true },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * POSTS_PER_PAGE,
      take: POSTS_PER_PAGE,
    }),
    prisma.post.count({ where }),
  ]);

  return {
    posts,
    total,
    totalPages: Math.ceil(total / POSTS_PER_PAGE),
    page,
  };
}

export async function getLatestPosts(limit = 6) {
  return prisma.post.findMany({
    where: publishedPostFilter,
    include: { category: true, author: true },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}

export async function getFeaturedPosts(limit = 3) {
  return prisma.post.findMany({
    where: publishedPostFilter,
    include: { category: true, author: true },
    orderBy: { createdAt: "desc" },
    skip: 6,
    take: limit,
  });
}

export async function getPostBySlug(slug: string) {
  return prisma.post.findFirst({
    where: { slug, published: true },
    include: { category: true, author: true },
  });
}

export async function getRelatedPosts(
  categoryId: number,
  excludeId: number,
  limit = 3,
) {
  return prisma.post.findMany({
    where: {
      published: true,
      categoryId,
      id: { not: excludeId },
    },
    include: { category: true, author: true },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}

export async function getAllCategories() {
  return prisma.category.findMany({
    include: {
      _count: { select: { posts: { where: publishedPostFilter } } },
    },
    orderBy: { title: "asc" },
  });
}

export async function getCategoryBySlug(slug: string) {
  return prisma.category.findUnique({
    where: { slug },
    include: {
      _count: { select: { posts: { where: publishedPostFilter } } },
    },
  });
}

export async function getPostsByCategorySlug(slug: string, page = 1) {
  const where: Prisma.PostWhereInput = {
    published: true,
    category: { slug },
  };

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where,
      include: { category: true, author: true },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * POSTS_PER_PAGE,
      take: POSTS_PER_PAGE,
    }),
    prisma.post.count({ where }),
  ]);

  return {
    posts,
    total,
    totalPages: Math.ceil(total / POSTS_PER_PAGE),
    page,
  };
}

export async function getAllPostSlugs() {
  return prisma.post.findMany({
    where: publishedPostFilter,
    select: { slug: true },
  });
}

export async function getAllCategorySlugs() {
  return prisma.category.findMany({
    select: { slug: true },
  });
}

export async function getAdminStats() {
  const [totalPosts, totalCategories, publishedPosts, recentPosts] =
    await Promise.all([
      prisma.post.count(),
      prisma.category.count(),
      prisma.post.count({ where: { published: true } }),
      prisma.post.findMany({
        include: { category: true, author: true },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);

  return { totalPosts, totalCategories, publishedPosts, recentPosts };
}

export async function getAllPostsAdmin() {
  return prisma.post.findMany({
    include: { category: true, author: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getPostByIdAdmin(id: number) {
  return prisma.post.findUnique({
    where: { id },
    include: { category: true, author: true },
  });
}

export async function getAllCategoriesAdmin() {
  return prisma.category.findMany({
    include: { _count: { select: { posts: true } } },
    orderBy: { title: "asc" },
  });
}

export async function getCategoryByIdAdmin(id: number) {
  return prisma.category.findUnique({
    where: { id },
    include: { _count: { select: { posts: true } } },
  });
}

export async function getCategoriesForSelect() {
  return prisma.category.findMany({
    select: { id: true, title: true },
    orderBy: { title: "asc" },
  });
}

export async function getAuthorsForSelect() {
  return prisma.author.findMany({
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });
}

export async function getAllAuthorsAdmin() {
  return prisma.author.findMany({
    include: { _count: { select: { posts: true } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function getAuthorByIdAdmin(id: number) {
  return prisma.author.findUnique({
    where: { id },
    include: { _count: { select: { posts: true } } },
  });
}

export async function getAuthorsPaginated(page = 1) {
  const where = { active: true };

  const [authors, total] = await Promise.all([
    prisma.author.findMany({
      where,
      include: {
        _count: { select: { posts: { where: publishedPostFilter } } },
        posts: {
          where: publishedPostFilter,
          select: {
            title: true,
            slug: true,
            createdAt: true,
          },
          orderBy: { createdAt: "desc" },
          take: 3,
        },
      },
      orderBy: { name: "asc" },
      skip: (page - 1) * AUTHORS_PER_PAGE,
      take: AUTHORS_PER_PAGE,
    }),
    prisma.author.count({ where }),
  ]);

  return {
    authors,
    total,
    totalPages: Math.ceil(total / AUTHORS_PER_PAGE),
    page,
  };
}

export async function getAllAuthors() {
  const result = await getAuthorsPaginated(1);
  return result.authors;
}

export async function getAuthorBySlug(slug: string) {
  return prisma.author.findFirst({
    where: { slug, active: true },
    include: {
      _count: { select: { posts: { where: publishedPostFilter } } },
    },
  });
}

export async function getPostsByAuthorSlug(slug: string, page = 1) {
  const where: Prisma.PostWhereInput = {
    published: true,
    author: { slug, active: true },
  };

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where,
      include: { category: true, author: true },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * POSTS_PER_PAGE,
      take: POSTS_PER_PAGE,
    }),
    prisma.post.count({ where }),
  ]);

  return {
    posts,
    total,
    totalPages: Math.ceil(total / POSTS_PER_PAGE),
    page,
  };
}

// ─── Prompt queries ───────────────────────────────────────────────

export async function getPrompts(options?: {
  page?: number;
  search?: string;
  platform?: AIPlatform;
  categorySlug?: string;
}) {
  const page = Math.max(1, options?.page ?? 1);
  const search = options?.search?.trim();

  const where: Prisma.PromptWhereInput = {
    ...(search
      ? {
          OR: [
            { title: { contains: search, mode: "insensitive" } },
            { description: { contains: search, mode: "insensitive" } },
          ],
        }
      : {}),
    ...(options?.platform ? { platform: options.platform } : {}),
    ...(options?.categorySlug ? { category: { slug: options.categorySlug } } : {}),
  };

  const [prompts, total] = await Promise.all([
    prisma.prompt.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PROMPTS_PER_PAGE,
      take: PROMPTS_PER_PAGE,
    }),
    prisma.prompt.count({ where }),
  ]);

  return {
    prompts,
    total,
    totalPages: Math.ceil(total / PROMPTS_PER_PAGE),
    page,
  };
}

export async function getPromptBySlug(slug: string) {
  return prisma.prompt.findUnique({
    where: { slug },
    include: { category: true },
  });
}

export async function getLatestPrompts(limit = 6) {
  return prisma.prompt.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}

export async function getAllPromptSlugs() {
  return prisma.prompt.findMany({ select: { slug: true } });
}
