import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { requirePermission } from "@/lib/auth/require";
import { denyIfTargetIsOwner } from "@/lib/users/owner-guard";

const Schema = z.object({
  hours: z.number().int().min(0).max(24 * 30).default(10)
});

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const auth = await requirePermission("can_manage_users");
  if (!auth.ok) return auth.res;

  const target = await prisma.user.findUnique({
    where: { id: params.id },
    select: { id: true, role: true }
  });
  if (!target) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const deny = denyIfTargetIsOwner(target);
  if (deny) return deny;

  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body ?? {});
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const blockedUntil =
    parsed.data.hours === 0
      ? null
      : new Date(Date.now() + parsed.data.hours * 60 * 60 * 1000);

  const updated = await prisma.user.update({
    where: { id: params.id },
    data: { blockedUntil },
    select: { id: true, nickname: true, role: true, blockedUntil: true }
  });

  return NextResponse.json({ user: updated });
}

