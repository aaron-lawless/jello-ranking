import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function testDatabase() {
  try {
    await prisma.$queryRawUnsafe("SELECT 1");
    const jellos = await prisma.jello.findMany({
      take: 1,
      select: { id: true },
    });

    console.log(`Database connection successful. Jello rows queryable: ${jellos.length}`);
  } catch (error) {
    console.error("Database connection failed.");
    if (error instanceof Error) console.error(error.message);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

testDatabase();
