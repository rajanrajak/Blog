import { Prisma, AIPlatform } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
  POSTS_PER_PAGE,
  PROMPTS_PER_PAGE,
  AUTHORS_PER_PAGE,
  TAGS_PER_PAGE,
  ADMIN_TAGS_PER_PAGE,
} from "@/lib/constants";

const publishedPostFilter: Prisma.PostWhereInput = { published: true };

const postInclude = {
  category: true,
  author: true,
  tags: { where: { active: true }, orderBy: { name: "asc" as const } },
};

export async function getPublishedPosts(options?: {
  page?: number;
  search?: string;
  categorySlug?: string;
  tagSlugs?: string[];
}) {
  const page = Math.max(1, options?.page ?? 1);
  const search = options?.search?.trim();
  const categorySlug = options?.categorySlug;
  const tagSlugs = options?.tagSlugs?.filter(Boolean);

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
    ...(tagSlugs?.length
      ? { tags: { some: { slug: { in: tagSlugs }, active: true } } }
      : {}),
  };

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where,
      include: postInclude,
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
    include: postInclude,
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}

export async function getFeaturedPosts(limit = 3) {
  return prisma.post.findMany({
    where: publishedPostFilter,
    include: postInclude,
    orderBy: { createdAt: "desc" },
    skip: 6,
    take: limit,
  });
}

export async function getPostBySlug(slug: string) {
  return prisma.post.findFirst({
    where: { slug, published: true },
    include: {
      category: true,
      author: true,
      tags: { where: { active: true }, orderBy: { name: "asc" } },
    },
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
    include: postInclude,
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
      include: postInclude,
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
  const [totalPosts, totalCategories, totalTags, publishedPosts, recentPosts] =
    await Promise.all([
      prisma.post.count(),
      prisma.category.count(),
      prisma.tag.count(),
      prisma.post.count({ where: { published: true } }),
      prisma.post.findMany({
        include: postInclude,
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);

  return { totalPosts, totalCategories, totalTags, publishedPosts, recentPosts };
}

export async function getAllPostsAdmin() {
  return prisma.post.findMany({
    include: { category: true, author: true, tags: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getPostByIdAdmin(id: number) {
  return prisma.post.findUnique({
    where: { id },
    include: { category: true, author: true, tags: true },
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
      include: postInclude,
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

// ─── Tag queries ──────────────────────────────────────────────────

export async function getTagsForSelect() {
  return prisma.tag.findMany({
    where: { active: true },
    select: { id: true, name: true, slug: true, color: true },
    orderBy: { name: "asc" },
  });
}

export async function getAllTagsAdmin() {
  return prisma.tag.findMany({
    include: { _count: { select: { posts: true } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function getTagsPaginatedAdmin(options?: {
  page?: number;
  search?: string;
  status?: "all" | "active" | "inactive";
  sortBy?: "name" | "createdAt" | "posts";
  sortOrder?: "asc" | "desc";
}) {
  const page = Math.max(1, options?.page ?? 1);
  const search = options?.search?.trim();
  const status = options?.status ?? "all";
  const sortBy = options?.sortBy ?? "createdAt";
  const sortOrder = options?.sortOrder ?? "desc";

  const where: Prisma.TagWhereInput = {
    ...(search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" } },
            { slug: { contains: search, mode: "insensitive" } },
            { description: { contains: search, mode: "insensitive" } },
          ],
        }
      : {}),
    ...(status === "active" ? { active: true } : {}),
    ...(status === "inactive" ? { active: false } : {}),
  };

  const orderBy: Prisma.TagOrderByWithRelationInput =
    sortBy === "posts"
      ? { posts: { _count: sortOrder } }
      : { [sortBy]: sortOrder };

  const [tags, total] = await Promise.all([
    prisma.tag.findMany({
      where,
      include: { _count: { select: { posts: true } } },
      orderBy,
      skip: (page - 1) * ADMIN_TAGS_PER_PAGE,
      take: ADMIN_TAGS_PER_PAGE,
    }),
    prisma.tag.count({ where }),
  ]);

  return {
    tags,
    total,
    totalPages: Math.ceil(total / ADMIN_TAGS_PER_PAGE),
    page,
  };
}

export async function getTagByIdAdmin(id: number) {
  return prisma.tag.findUnique({
    where: { id },
    include: {
      _count: { select: { posts: true } },
      posts: {
        include: { category: true, author: true },
        orderBy: { createdAt: "desc" },
        take: 10,
      },
    },
  });
}

export async function getTagsPaginated(page = 1) {
  const where = { active: true };

  const [tags, total] = await Promise.all([
    prisma.tag.findMany({
      where,
      include: { _count: { select: { posts: { where: publishedPostFilter } } } },
      orderBy: { name: "asc" },
      skip: (page - 1) * TAGS_PER_PAGE,
      take: TAGS_PER_PAGE,
    }),
    prisma.tag.count({ where }),
  ]);

  return {
    tags,
    total,
    totalPages: Math.ceil(total / TAGS_PER_PAGE),
    page,
  };
}

export async function getAllTags() {
  const result = await getTagsPaginated(1);
  return result.tags;
}

export async function getTagBySlug(slug: string) {
  return prisma.tag.findFirst({
    where: { slug, active: true },
    include: {
      _count: { select: { posts: { where: publishedPostFilter } } },
    },
  });
}

export async function getPostsByTagSlug(slug: string, page = 1) {
  const where: Prisma.PostWhereInput = {
    published: true,
    tags: { some: { slug, active: true } },
  };

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where,
      include: postInclude,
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

export async function getPopularTags(limit = 10) {
  return prisma.tag.findMany({
    where: { active: true },
    include: { _count: { select: { posts: { where: publishedPostFilter } } } },
    orderBy: { posts: { _count: "desc" } },
    take: limit,
  });
}

export async function getAllTagSlugs() {
  return prisma.tag.findMany({
    where: { active: true },
    select: { slug: true },
  });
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
