import { auth } from "@/auth";
import prisma from "@/lib/prisma";

export default async function Home() {
  const session = await auth();
  const postCount = await prisma.post.count();
  const userCount = await prisma.user.count();

  return (
    <>
      <h2 className="mb-4 text-4xl font-bold text-gray-900">
        {session
          ? `Welcome back, ${session.user?.name || session.user?.email}!`
          : "Welcome to Superblog"}
      </h2>
      <p className="mb-8 text-lg text-gray-600">
        A full-stack blog application built with Next.js, Prisma, and
        NextAuth.js.
      </p>

      <div className="flex gap-4 mb-8">
        <div className="px-6 py-4 text-center rounded-lg bg-blue-50">
          <p className="text-3xl font-bold text-blue-600">{postCount}</p>
          <p className="text-sm text-blue-700">Posts</p>
        </div>
        <div className="px-6 py-4 text-center rounded-lg bg-green-50">
          <p className="text-3xl font-bold text-green-600">{userCount}</p>
          <p className="text-sm text-green-700">Users</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h3 className="mb-2 text-lg font-semibold text-gray-800">
            📝 Blog Posts
          </h3>
          <p className="text-gray-600">
            Create, read, and delete blog posts with a real database.
          </p>
        </div>

        <div className="p-6 bg-white rounded-lg shadow-md">
          <h3 className="mb-2 text-lg font-semibold text-gray-800">
            🔐 Authentication
          </h3>
          <p className="text-gray-600">
            {session
              ? `Signed in as ${session.user?.email}`
              : "Sign in to create and manage posts."}
          </p>
        </div>
      </div>
    </>
  );
}
