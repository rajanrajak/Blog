import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slugify";

export async function uniqueAuthorSlug(base: string): Promise<string> {
  const slug = slugify(base);
  let attempt = 0;

  while (true) {
    const candidate = attempt === 0 ? slug : `${slug}-${attempt}`;
    const existing = await prisma.author.findUnique({ where: { slug: candidate } });
    if (!existing) return candidate;
    attempt++;
  }
}

export async function resolveAuthorIdFromName(name: string): Promise<number> {
  const trimmed = name.trim();

  const existing = await prisma.author.findFirst({
    where: { name: { equals: trimmed, mode: "insensitive" } },
  });

  if (existing) return existing.id;

  const author = await prisma.author.create({
    data: {
      name: trimmed,
      slug: await uniqueAuthorSlug(trimmed),
      bio: null,
      image: null,
    },
  });

  return author.id;
}
