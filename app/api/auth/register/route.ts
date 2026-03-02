import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { hashPassword } from "@/lib/auth/password";
import { signAuthToken } from "@/lib/auth/jwt";
import { setAuthCookie } from "@/lib/auth/session";
import { rateLimit } from "@/lib/security/rate-limit";
import { Role } from "@prisma/client";

const RegisterSchema = z.object({
  nickname: z.string().min(2).max(32).regex(/^[a-zA-Z0-9_-]+$/),
  email: z.string().email().optional().nullable(),
  password: z.string().min(6).max(128)
});

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";

  const rl = rateLimit(`register:${ip}`, { windowMs: 60_000, limit: 5 });
  if (!rl.ok) {
    return NextResponse.json(
      { error: "rate_limited" },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = RegisterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const existing = await prisma.user.findFirst({
    where: {
      OR: [
        { nickname: parsed.data.nickname },
        ...(parsed.data.email ? [{ email: parsed.data.email }] : [])
      ]
    }
  });
  if (existing) {
    return NextResponse.json(
      { error: "nickname_or_email_taken" },
      { status: 409 }
    );
  }

  const passwordHash = await hashPassword(parsed.data.password);
  const user = await prisma.user.create({
    data: {
      nickname: parsed.data.nickname,
      email: parsed.data.email ?? null,
      passwordHash,
      role: Role.MEMBER
    },
    select: { id: true, nickname: true, role: true }
  });

  const token = await signAuthToken({ sub: user.id, role: user.role });
  setAuthCookie(token);

  return NextResponse.json(
    { ok: true, user: { id: user.id, nickname: user.nickname, role: user.role } },
    { status: 201 }
  );
}
