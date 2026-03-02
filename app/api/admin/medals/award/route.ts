import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { requirePermission } from "@/lib/auth/require";

const Schema = z.object({
  userId: z.string().min(1),
  medalId: z.string().min(1)
});

export async function POST(req: Request) {
  const auth = await requirePermission("can_manage_medals");
  if (!auth.ok) return auth.res;

  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({
    where: { id: parsed.data.userId }
  });
  if (!user) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const userMedal = await prisma.userMedal.upsert({
    where: {
      userId_medalId: { userId: parsed.data.userId, medalId: parsed.data.medalId }
    },
    create: { userId: parsed.data.userId, medalId: parsed.data.medalId },
    update: {}
  });

  return NextResponse.json({ userMedal }, { status: 201 });
}

