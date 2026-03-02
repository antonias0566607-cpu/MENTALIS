import { NextResponse } from "next/server";
import { getAuthContext } from "@/lib/auth/current-user";
import { ROLE_PERMISSIONS } from "@/lib/auth/roles";

export async function GET() {
  const ctx = await getAuthContext();
  if (!ctx) return NextResponse.json({ user: null }, { status: 200 });

  return NextResponse.json({
    user: ctx.user,
    permissions: ROLE_PERMISSIONS[ctx.user.role]
  });
}

