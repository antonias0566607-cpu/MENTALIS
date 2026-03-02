import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { requirePermission } from "@/lib/auth/require";
import { denyIfTargetIsOwner } from "@/lib/users/owner-guard";
import { Role } from "@prisma/client";

const Schema = z.object({
  role: z.nativeEnum(Role)
});

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const auth = await requirePermission("can_manage_users");
  if (!auth.ok) return auth.res;

  // Somente OWNER pode alterar cargos.
  if (auth.ctx.user.role !== "OWNER") {
    return NextResponse.json({ error: "owner_only" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const target = await prisma.user.findUnique({
    where: { id: params.id },
    select: { id: true, role: true }
  });
  if (!target) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const deny = denyIfTargetIsOwner(target);
  if (deny) return deny;

  const updated = await prisma.user.update({
    where: { id: params.id },
    data: { role: parsed.data.role },
    select: { id: true, nickname: true, role: true }
  });

  return NextResponse.json({ user: updated });
}

