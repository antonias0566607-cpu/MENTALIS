import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { requireAuth, requirePermission } from "@/lib/auth/require";
import { TestType } from "@prisma/client";

const CreateSchema = z.object({
  question: z.string().min(5).max(4000),
  type: z.nativeEnum(TestType),
  correctAnswer: z.string().min(1).max(4000)
});

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const auth = await requireAuth();
  if (!auth.ok) return auth.res;

  const tests = await prisma.test.findMany({
    where: { bookId: params.id },
    orderBy: [{ id: "asc" }],
    select: { id: true, bookId: true, question: true, type: true }
  });

  return NextResponse.json({ tests });
}

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const auth = await requirePermission("can_create_tests");
  if (!auth.ok) return auth.res;

  const body = await req.json().catch(() => null);
  const parsed = CreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const test = await prisma.test.create({
    data: { ...parsed.data, bookId: params.id }
  });

  return NextResponse.json({ test }, { status: 201 });
}

