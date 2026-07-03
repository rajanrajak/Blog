import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/api-auth";
import { tagSchema } from "@/lib/validations";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const tagId = Number(id);

  if (Number.isNaN(tagId)) {
    return NextResponse.json({ error: "Invalid tag id." }, { status: 400 });
  }

  const tag = await prisma.tag.findUnique({
    where: { id: tagId },
    include: {
      _count: { select: { posts: true } },
      posts: {
        select: {
          id: true,
          title: true,
          slug: true,
          published: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!tag) {
    return NextResponse.json({ error: "Tag not found." }, { status: 404 });
  }

  return NextResponse.json(tag);
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  const { id } = await context.params;
  const tagId = Number(id);

  if (Number.isNaN(tagId)) {
    return NextResponse.json({ error: "Invalid tag id." }, { status: 400 });
  }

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
      NOT: { id: tagId },
    },
  });

  if (existing) {
    return NextResponse.json(
      { error: "A tag with this name or slug already exists." },
      { status: 409 },
    );
  }

  try {
    const tag = await prisma.tag.update({
      where: { id: tagId },
      data: {
        name: parsed.data.name,
        slug: parsed.data.slug,
        description: parsed.data.description ?? null,
        color: parsed.data.color ?? "#6366f1",
        active: parsed.data.active,
      },
      include: { _count: { select: { posts: true } } },
    });
    return NextResponse.json(tag);
  } catch {
    return NextResponse.json({ error: "Tag not found." }, { status: 404 });
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  const { id } = await context.params;
  const tagId = Number(id);

  if (Number.isNaN(tagId)) {
    return NextResponse.json({ error: "Invalid tag id." }, { status: 400 });
  }

  try {
    await prisma.tag.delete({ where: { id: tagId } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Tag not found." }, { status: 404 });
  }
}
