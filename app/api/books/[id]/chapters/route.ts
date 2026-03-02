import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { requireAuth, requirePermission } from "@/lib/auth/require";

const CreateSchema = z.object({
  title: z.string().min(2).max(120),
  content: z.string().min(1).max(200_000),
  illustrationSvg: z.string().min(1).max(200_000).nullable().default(null),
  orderIndex: z.number().int().min(0).max(10_000)
});

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const auth = await requireAuth();
  if (!auth.ok) return auth.res;

  const chapters = await prisma.chapter.findMany({
    where: { bookId: params.id },
    orderBy: [{ orderIndex: "asc" }],
    select: {
      id: true,
      bookId: true,
      title: true,
      orderIndex: true,
      illustrationSvg: true
    }
  });
  return NextResponse.json({ chapters });
}

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const auth = await requirePermission("can_edit_books");
  if (!auth.ok) return auth.res;

  const body = await req.json().catch(() => null);
  const parsed = CreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const chapter = await prisma.chapter.create({
    data: { ...parsed.data, bookId: params.id }
  });
  return NextResponse.json({ chapter }, { status: 201 });
}

