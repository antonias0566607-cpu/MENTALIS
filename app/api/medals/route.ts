import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { requireAuth, requirePermission } from "@/lib/auth/require";
import { z } from "zod";
import { MedalRarity } from "@prisma/client";

const CreateSchema = z.object({
  name: z.string().min(2).max(80),
  description: z.string().min(0).max(500),
  rarity: z.nativeEnum(MedalRarity),
  iconSvg: z.string().min(10).max(200_000)
});

export async function GET() {
  const auth = await requireAuth();
  if (!auth.ok) return auth.res;

  const medals = await prisma.medal.findMany({
    orderBy: [{ rarity: "asc" }, { name: "asc" }],
    select: { id: true, name: true, description: true, rarity: true, iconSvg: true }
  });
  return NextResponse.json({ medals });
}

export async function POST(req: Request) {
  const auth = await requirePermission("can_manage_medals");
  if (!auth.ok) return auth.res;

  const body = await req.json().catch(() => null);
  const parsed = CreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const medal = await prisma.medal.create({ data: parsed.data });
  return NextResponse.json({ medal }, { status: 201 });
}

