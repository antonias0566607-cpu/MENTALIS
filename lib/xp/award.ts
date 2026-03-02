import { prisma } from "@/lib/db/prisma";
import { resolveLevelFromXp } from "@/lib/xp/levels";

export async function awardXp(input: {
  userId: string;
  amount: number;
  reason: string;
}) {
  return prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({
      where: { id: input.userId },
      select: { xp: true }
    });
    if (!user) throw new Error("User not found");

    const nextXp = Math.max(user.xp + input.amount, 0);
    const nextLevel = resolveLevelFromXp(nextXp).level;

    const updated = await tx.user.update({
      where: { id: input.userId },
      data: { xp: nextXp, level: nextLevel },
      select: { id: true, xp: true, level: true }
    });

    await tx.xpLog.create({
      data: { userId: input.userId, amount: input.amount, reason: input.reason }
    });

    return updated;
  });
}

