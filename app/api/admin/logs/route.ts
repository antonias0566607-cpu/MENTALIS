import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requirePermission } from "@/lib/auth/require";

export async function GET() {
  const auth = await requirePermission("can_view_logs");
  if (!auth.ok) return auth.res;

  const [xpLogs, results, chat] = await Promise.all([
    prisma.xpLog.findMany({
      orderBy: [{ createdAt: "desc" }],
      take: 50,
      select: {
        id: true,
        userId: true,
        amount: true,
        reason: true,
        createdAt: true
      }
    }),
    prisma.result.findMany({
      orderBy: [{ createdAt: "desc" }],
      take: 50,
      select: { id: true, userId: true, bookId: true, score: true, createdAt: true }
    }),
    prisma.chatMessage.findMany({
      orderBy: [{ createdAt: "desc" }],
      take: 50,
      select: { id: true, userId: true, room: true, message: true, createdAt: true }
    })
  ]);

  return NextResponse.json({ xpLogs, results, chat });
}

