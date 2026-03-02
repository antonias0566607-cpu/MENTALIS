import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { requireAuth } from "@/lib/auth/require";
import { rateLimit } from "@/lib/security/rate-limit";

const CreateSchema = z.object({
  room: z.string().min(1).max(64).default("global"),
  message: z.string().min(1).max(1000)
});

function sanitizeMessage(msg: string) {
  // Mantém texto puro e evita tags simples. (UI deve renderizar como texto, não HTML)
  return msg.replace(/[<>]/g, "");
}

export async function GET(req: Request) {
  const auth = await requireAuth();
  if (!auth.ok) return auth.res;

  const url = new URL(req.url);
  const room = url.searchParams.get("room") ?? "global";

  const messages = await prisma.chatMessage.findMany({
    where: { room },
    orderBy: [{ createdAt: "desc" }],
    take: 50,
    select: {
      id: true,
      room: true,
      message: true,
      createdAt: true,
      user: { select: { id: true, nickname: true, role: true, avatarUrl: true } }
    }
  });

  return NextResponse.json({ messages: messages.reverse() });
}

export async function POST(req: Request) {
  const auth = await requireAuth();
  if (!auth.ok) return auth.res;

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const rl = rateLimit(`chat:${ip}`, { windowMs: 15_000, limit: 10 });
  if (!rl.ok) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = CreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const created = await prisma.chatMessage.create({
    data: {
      userId: auth.ctx.user.id,
      room: parsed.data.room,
      message: sanitizeMessage(parsed.data.message)
    },
    select: {
      id: true,
      room: true,
      message: true,
      createdAt: true
    }
  });

  return NextResponse.json({ message: created }, { status: 201 });
}

