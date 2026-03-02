import { jwtVerify, SignJWT } from "jose";

type JwtPayload = {
  sub: string; // userId
  role: string;
};

function secretKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("Missing JWT_SECRET env var");
  return new TextEncoder().encode(secret);
}

export async function signAuthToken(payload: JwtPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secretKey());
}

export async function verifyAuthToken(token: string) {
  const { payload } = await jwtVerify(token, secretKey());
  return payload as unknown as JwtPayload & {
    iat: number;
    exp: number;
  };
}

