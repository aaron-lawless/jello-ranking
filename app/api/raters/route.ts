import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      rankings: { select: { score: true } },
    },
  });

  const raters = users
    .map((user) => {
      const count = user.rankings.length;
      const average =
        count === 0
          ? null
          : user.rankings.reduce((sum, ranking) => sum + Number(ranking.score), 0) / count;

      return { id: user.id, name: user.name, average, count };
    })
    .sort((a, b) => (b.average ?? -1) - (a.average ?? -1) || a.name.localeCompare(b.name));

  return NextResponse.json({ raters });
}
