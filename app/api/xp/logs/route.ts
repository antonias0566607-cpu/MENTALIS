import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth } from "@/lib/auth/require";

export async function GET() {
  const auth = await requireAuth();
  if (!auth.ok) return auth.res;

  const logs = await prisma.xpLog.findMany({
    where: { userId: auth.ctx.user.id },
    orderBy: [{ createdAt: "desc" }],
    take: 50,
    select: { id: true, amount: true, reason: true, createdAt: true }
  });

  return NextResponse.json({ logs });
}

