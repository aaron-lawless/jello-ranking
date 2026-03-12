import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../app/generated/prisma/client";
import { posts, users } from "./seed-data";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Create users with hashed passwords
  const createdUsers = await Promise.all(
    users.map((user) =>
      prisma.user.create({
        data: {
          email: user.email,
          name: user.name,
          password: bcrypt.hashSync("password123", 10),
        },
      }),
    ),
  );

  // Map lowercase name → id for post assignment
  const userIdByName: Record<string, string> = {};
  for (const user of createdUsers) {
    userIdByName[user.name!.toLowerCase()] = user.id;
  }

  // Create posts with author references
  await prisma.post.createMany({
    data: posts.map((post) => ({
      title: post.title,
      content: post.content,
      published: post.published,
      authorId: userIdByName[post.authorKey],
    })),
  });

  console.log(`Seeded ${createdUsers.length} users and ${posts.length} posts.`);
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
