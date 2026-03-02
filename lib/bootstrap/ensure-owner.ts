import { prisma } from "@/lib/db/prisma";
import { hashPassword } from "@/lib/auth/password";
import { Role } from "@prisma/client";

let ensured = false;

export async function ensureOwnerUser() {
  if (ensured) return;
  ensured = true;

  const count = await prisma.user.count();
  if (count > 0) return;

  const ownerPassword = process.env.OWNER_PASSWORD;
  if (!ownerPassword) {
    // Sem senha, não cria (evita OWNER sem credencial definida).
    return;
  }

  const passwordHash = await hashPassword(ownerPassword);

  await prisma.user.create({
    data: {
      id: "001",
      nickname: "Natan",
      email: null,
      passwordHash,
      role: Role.OWNER,
      xp: 999999,
      level: 6,
      blockedUntil: null,
      avatarUrl: null
    }
  });
}

