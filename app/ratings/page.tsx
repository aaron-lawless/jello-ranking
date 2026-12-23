import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import RatingsTable from "./RatingsTable";

export default async function RatingsPage() {
  const session = await auth();
  const jellos = await prisma.jello.findMany({
    select: {
      id: true,
      name: true,
      date: true,
      description: true,
      rankings: { select: { score: true } },
    },
  });

  const ratings = jellos
    .map((jello) => {
      const count = jello.rankings.length;
      const average =
        count === 0
          ? null
          : jello.rankings.reduce((sum, ranking) => sum + Number(ranking.score), 0) / count;

      return {
        id: jello.id,
        name: jello.name,
        average,
        raters: count,
        dateOfCreation: `${String(jello.date.getUTCMonth() + 1).padStart(2, "0")}/${String(jello.date.getUTCDate()).padStart(2, "0")}/${jello.date.getUTCFullYear()}`,
        description: jello.description,
      };
    })
    .sort((a, b) => (b.average ?? -1) - (a.average ?? -1) || a.name.localeCompare(b.name));

  return <RatingsTable ratings={ratings} canCreate={!!session} />;
}
