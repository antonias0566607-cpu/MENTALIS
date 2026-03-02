import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requirePermission } from "@/lib/auth/require";

export async function GET() {
  const auth = await requirePermission("can_manage_users");
  if (!auth.ok) return auth.res;

  const users = await prisma.user.findMany({
    orderBy: [{ xp: "desc" }, { createdAt: "asc" }],
    select: {
      id: true,
      nickname: true,
      email: true,
      role: true,
      xp: true,
      level: true,
      blockedUntil: true,
      avatarUrl: true,
      createdAt: true
    }
  });

  return NextResponse.json({ users });
}

