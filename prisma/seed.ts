import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const userCount = await prisma.user.count();
  if (userCount > 0) return;

  const ownerPassword = process.env.OWNER_PASSWORD;
  if (!ownerPassword) {
    throw new Error(
      "Missing OWNER_PASSWORD env var. Set it before running seed."
    );
  }

  const passwordHash = await bcrypt.hash(ownerPassword, 12);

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

  // Medalha exclusiva do OWNER (opcional, mas útil para a hierarquia)
  const medal = await prisma.medal.create({
    data: {
      name: "Fundador Estrutural",
      description: "Exclusiva do OWNER.",
      rarity: "absolute",
      iconSvg:
        "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor'><path d='M12 2l2.39 6.97H22l-5.8 4.21L18.58 20 12 15.77 5.42 20l2.38-6.82L2 8.97h7.61L12 2z'/></svg>"
    }
  });

  await prisma.userMedal.create({
    data: {
      userId: "001",
      medalId: medal.id
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

