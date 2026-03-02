import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const AUTH_COOKIE = "mentalis_token";

function secretKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret) return null;
  return new TextEncoder().encode(secret);
}

async function verify(token: string) {
  const key = secretKey();
  if (!key) return null;
  try {
    const { payload } = await jwtVerify(token, key);
    return payload as unknown as { sub: string; role: string };
  } catch {
    return null;
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const protectedApi = pathname.startsWith("/api/admin");
  const protectedPage = pathname.startsWith("/admin");
  if (!protectedApi && !protectedPage) return NextResponse.next();

  const token = req.cookies.get(AUTH_COOKIE)?.value ?? null;
  if (!token) {
    const url = req.nextUrl.clone();
    url.pathname = protectedPage ? "/login" : "/api/auth/me";
    return NextResponse.redirect(url);
  }

  const decoded = await verify(token);
  if (!decoded) {
    const url = req.nextUrl.clone();
    url.pathname = protectedPage ? "/login" : "/api/auth/me";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/admin/:path*", "/admin/:path*"]
};

