import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { requireAuth } from "@/lib/auth/require";
import { awardXp } from "@/lib/xp/award";

const Schema = z.object({
  bookId: z.string().min(1),
  answers: z
    .array(
      z.object({
        testId: z.string().min(1),
        answer: z.string().min(0).max(4000)
      })
    )
    .min(1)
});

function normalize(s: string) {
  return s.trim().toLowerCase();
}

function scoreDiscursive(answer: string, expected: string) {
  const a = normalize(answer);
  const e = normalize(expected);
  if (!a) return 0;
  if (a === e) return 1;
  if (a.includes(e) || e.includes(a)) return 0.7;
  return 0.25; // placeholder até integrar IA
}

export async function POST(req: Request) {
  const auth = await requireAuth();
  if (!auth.ok) return auth.res;

  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const tests = await prisma.test.findMany({
    where: { bookId: parsed.data.bookId },
    select: { id: true, type: true, correctAnswer: true }
  });

  const byId = new Map(tests.map((t) => [t.id, t]));

  let points = 0;
  let maxPoints = 0;

  for (const a of parsed.data.answers) {
    const t = byId.get(a.testId);
    if (!t) continue;
    maxPoints += 1;

    if (t.type === "mcq") {
      points += normalize(a.answer) === normalize(t.correctAnswer) ? 1 : 0;
    } else {
      points += scoreDiscursive(a.answer, t.correctAnswer);
    }
  }

  const score10 = maxPoints === 0 ? 0 : (points / maxPoints) * 10;

  const result = await prisma.$transaction(async (tx) => {
    const created = await tx.result.create({
      data: {
        userId: auth.ctx.user.id,
        bookId: parsed.data.bookId,
        score: score10
      }
    });

    if (auth.ctx.user.role !== "OWNER" && score10 < 5) {
      await tx.user.update({
        where: { id: auth.ctx.user.id },
        data: { blockedUntil: new Date(Date.now() + 10 * 60 * 60 * 1000) }
      });
    }

    return created;
  });

  const xpEarned = Math.round(Math.max(0, score10) * 120);
  await awardXp({
    userId: auth.ctx.user.id,
    amount: xpEarned,
    reason: `Prova do livro ${parsed.data.bookId} · nota ${score10.toFixed(2)}`
  });

  return NextResponse.json({ result, xpEarned });
}

