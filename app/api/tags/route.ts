import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/api-auth";
import { tagSchema } from "@/lib/validations";
import { ADMIN_TAGS_PER_PAGE } from "@/lib/constants";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const search = searchParams.get("search")?.trim();
  const status = searchParams.get("status");

  const where = {
    ...(search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" as const } },
            { slug: { contains: search, mode: "insensitive" as const } },
            { description: { contains: search, mode: "insensitive" as const } },
          ],
        }
      : {}),
    ...(status === "active" ? { active: true } : {}),
    ...(status === "inactive" ? { active: false } : {}),
  };

  const [tags, total] = await Promise.all([
    prisma.tag.findMany({
      where,
      include: { _count: { select: { posts: true } } },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * ADMIN_TAGS_PER_PAGE,
      take: ADMIN_TAGS_PER_PAGE,
    }),
    prisma.tag.count({ where }),
  ]);

  return NextResponse.json({
    tags,
    total,
    page,
    totalPages: Math.ceil(total / ADMIN_TAGS_PER_PAGE),
  });
}

export async function POST(request: NextRequest) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  const body = await request.json();
  const parsed = tagSchema.safeParse({ active: true, ...body });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const existing = await prisma.tag.findFirst({
    where: {
      OR: [
        { name: { equals: parsed.data.name, mode: "insensitive" } },
        { slug: parsed.data.slug },
      ],
    },
  });

  if (existing) {
    return NextResponse.json(
      { error: "A tag with this name or slug already exists." },
      { status: 409 },
    );
  }

  const tag = await prisma.tag.create({
    data: {
      name: parsed.data.name,
      slug: parsed.data.slug,
      description: parsed.data.description ?? null,
      color: parsed.data.color ?? "#6366f1",
      active: parsed.data.active,
    },
    include: { _count: { select: { posts: true } } },
  });

  return NextResponse.json(tag, { status: 201 });
}
