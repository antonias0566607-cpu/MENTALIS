import { Role } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import { verifyAuthToken } from "@/lib/auth/jwt";
import { getAuthCookie } from "@/lib/auth/session";

export type AuthContext = {
  user: {
    id: string;
    nickname: string;
    role: Role;
    xp: number;
    level: number;
    blockedUntil: Date | null;
  };
};

export async function getAuthContext(): Promise<AuthContext | null> {
  const token = getAuthCookie();
  if (!token) return null;

  let decoded: { sub: string } | null = null;
  try {
    decoded = await verifyAuthToken(token);
  } catch {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { id: decoded.sub },
    select: {
      id: true,
      nickname: true,
      role: true,
      xp: true,
      level: true,
      blockedUntil: true
    }
  });
  if (!user) return null;

  if (user.role !== "OWNER" && user.blockedUntil && user.blockedUntil > new Date()) {
    return null;
  }

  return { user };
}

