import { PrismaClient, AIPlatform } from "@prisma/client";
import { authors } from "../data/authors";
import { categories } from "../data/categories";
import { posts } from "../data/posts";
import { tags } from "../data/tags";

const prisma = new PrismaClient();

const samplePrompts: {
  title: string;
  slug: string;
  description: string;
  content: string;
  platform: AIPlatform;
  categorySlug: string;
  tags: string[];
}[] = [
  {
    title: "Code Review Assistant",
    slug: "code-review-assistant",
    description: "Get thorough, constructive code reviews with actionable feedback.",
    content:
      "You are an expert software engineer conducting a code review. Analyze the provided code for bugs, security issues, performance problems, and style improvements. Provide specific, actionable feedback organized by severity.",
    platform: "CHATGPT",
    categorySlug: "web-development",
    tags: ["coding", "review", "quality"],
  },
  {
    title: "Long Document Summarizer",
    slug: "long-document-summarizer",
    description: "Summarize lengthy documents while preserving key insights and structure.",
    content:
      "You are a skilled analyst. Read the following document carefully and produce a structured summary with: executive summary, key points, important details, and recommended next steps. Preserve nuance and cite specific sections when relevant.",
    platform: "CLAUDE",
    categorySlug: "productivity",
    tags: ["summarization", "documents", "analysis"],
  },
  {
    title: "Unit Test Generator",
    slug: "unit-test-generator",
    description: "Generate comprehensive unit tests for the selected function or class.",
    content:
      "Generate unit tests for the following code. Include edge cases, error handling, and happy path scenarios. Use the project's existing test framework conventions. Explain any assumptions made.",
    platform: "COPILOT",
    categorySlug: "web-development",
    tags: ["testing", "typescript", "automation"],
  },
  {
    title: "Refactor with Context",
    slug: "refactor-with-context",
    description: "Refactor code in Cursor while respecting project patterns and architecture.",
    content:
      "Refactor the selected code to improve readability and maintainability. Follow existing project conventions, preserve behavior, and explain each change. Suggest follow-up improvements if applicable.",
    platform: "CURSOR",
    categorySlug: "web-development",
    tags: ["refactoring", "cursor", "clean-code"],
  },
];

function buildContent(description: string, title: string) {
  return `${description}\n\nThis article explores practical ideas and real-world approaches you can apply to your own projects. Whether you are just getting started or looking to deepen your expertise, the concepts covered in "${title}" are designed to be immediately useful in your day-to-day development work.\n\nContinue exploring related topics in our blog archive for more insights from the DevBlog community.`;
}

async function main() {
  console.log("Seeding database...");

  await prisma.prompt.deleteMany();
  await prisma.post.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.author.deleteMany();
  await prisma.category.deleteMany();

  const categoryMap = new Map<string, number>();
  const authorMap = new Map<string, number>();
  const tagMap = new Map<string, number>();

  for (const category of categories) {
    const created = await prisma.category.create({
      data: {
        title: category.title,
        slug: category.slug,
        description: category.description,
      },
    });
    categoryMap.set(category.slug, created.id);
  }

  for (const author of authors) {
    const created = await prisma.author.create({
      data: {
        name: author.name,
        slug: author.slug,
        bio: author.bio,
        image: author.image,
      },
    });
    authorMap.set(author.slug, created.id);
  }

  for (const tag of tags) {
    const created = await prisma.tag.create({
      data: {
        name: tag.name,
        slug: tag.slug,
        description: tag.description,
        color: tag.color,
      },
    });
    tagMap.set(tag.slug, created.id);
  }

  const tagIds = Array.from(tagMap.values());

  for (const [index, post] of posts.entries()) {
    const categoryId = categoryMap.get(post.category);
    const author = authors[index % authors.length];
    const authorId = authorMap.get(author.slug);
    if (!categoryId || !authorId) continue;

    await prisma.post.create({
      data: {
        title: post.title,
        slug: post.slug,
        description: post.description,
        content: buildContent(post.description, post.title),
        image: post.image,
        published: true,
        categoryId,
        authorId,
        tags: {
          connect: [
            { id: tagIds[index % tagIds.length] },
            { id: tagIds[(index + 2) % tagIds.length] },
          ],
        },
      },
    });
  }

  for (const prompt of samplePrompts) {
    const categoryId = categoryMap.get(prompt.categorySlug);
    if (!categoryId) continue;

    await prisma.prompt.create({
      data: {
        title: prompt.title,
        slug: prompt.slug,
        description: prompt.description,
        content: prompt.content,
        platform: prompt.platform,
        categoryId,
        tags: prompt.tags,
      },
    });
  }

  console.log(
    `Seeded ${categories.length} categories, ${authors.length} authors, ${tags.length} tags, ${posts.length} posts, and ${samplePrompts.length} prompts.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
