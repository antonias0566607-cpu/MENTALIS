import { NextResponse } from "next/server";
import { getAuthContext } from "@/lib/auth/current-user";
import { hasPermission, type Permission } from "@/lib/auth/roles";

export async function requireAuth() {
  const ctx = await getAuthContext();
  if (!ctx) {
    return { ok: false as const, res: NextResponse.json({ error: "unauthorized" }, { status: 401 }) };
  }
  return { ok: true as const, ctx };
}

export async function requirePermission(permission: Permission) {
  const auth = await requireAuth();
  if (!auth.ok) return auth;

  if (!hasPermission(auth.ctx.user.role, permission)) {
    return {
      ok: false as const,
      res: NextResponse.json({ error: "forbidden" }, { status: 403 })
    };
  }
  return auth;
}

