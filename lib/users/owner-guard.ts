import { NextResponse } from "next/server";

export function denyIfTargetIsOwner(target: { id: string; role: string }) {
  if (target.id === "001" || target.role === "OWNER") {
    return NextResponse.json({ error: "owner_protected" }, { status: 403 });
  }
  return null;
}

