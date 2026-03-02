import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { requireAuth, requirePermission } from "@/lib/auth/require";

const CreateSchema = z.object({
  title: z.string().min(2).max(120),
  category: z.string().min(2).max(64),
  description: z.string().min(0).max(2000).default(""),
  difficulty: z.string().min(1).max(32).default("medium"),
  tags: z.array(z.string().min(1).max(32)).default([])
});

export async function GET() {
  const auth = await requireAuth();
  if (!auth.ok) return auth.res;

  const books = await prisma.book.findMany({
    orderBy: [{ category: "asc" }, { title: "asc" }],
    select: {
      id: true,
      title: true,
      category: true,
      description: true,
      difficulty: true,
      tags: true
    }
  });

  return NextResponse.json({ books });
}

export async function POST(req: Request) {
  const auth = await requirePermission("can_edit_books");
  if (!auth.ok) return auth.res;

  const body = await req.json().catch(() => null);
  const parsed = CreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const book = await prisma.book.create({ data: parsed.data });
  return NextResponse.json({ book }, { status: 201 });
}

