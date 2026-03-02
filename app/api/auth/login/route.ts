import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { rateLimit } from "@/lib/security/rate-limit";
import { verifyPassword } from "@/lib/auth/password";
import { signAuthToken } from "@/lib/auth/jwt";
import { setAuthCookie } from "@/lib/auth/session";

const LoginSchema = z.object({
  nickname: z.string().min(2).max(32),
  password: z.string().min(6).max(128)
});

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";

  const rl = rateLimit(`login:${ip}`, { windowMs: 60_000, limit: 10 });
  if (!rl.ok) {
    return NextResponse.json(
      { error: "rate_limited" },
      {
        status: 429,
        headers: {
          "Retry-After": Math.ceil((rl.retryAfterMs ?? 0) / 1000).toString()
        }
      }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = LoginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({
    where: { nickname: parsed.data.nickname },
    select: {
      id: true,
      nickname: true,
      role: true,
      passwordHash: true,
      blockedUntil: true
    }
  });

  if (!user) {
    return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }

  const ok = await verifyPassword(parsed.data.password, user.passwordHash);
  if (!ok) {
    return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }

  if (user.role !== "OWNER" && user.blockedUntil && user.blockedUntil > new Date()) {
    return NextResponse.json(
      { error: "blocked", blockedUntil: user.blockedUntil.toISOString() },
      { status: 403 }
    );
  }

  const token = await signAuthToken({ sub: user.id, role: user.role });
  setAuthCookie(token);

  return NextResponse.json({
    ok: true,
    user: { id: user.id, nickname: user.nickname, role: user.role }
  });
}

