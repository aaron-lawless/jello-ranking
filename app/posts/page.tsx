import prisma from "@/lib/prisma";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Posts — Superblog",
  description: "Browse all blog posts on Superblog",
};

export default async function PostsPage() {
  const posts = await prisma.post.findMany({
    include: { author: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <h2 className="mb-4 text-3xl font-bold text-gray-900">All Posts</h2>
      <p className="mb-8 text-gray-600">{posts.length} posts</p>

      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="mb-1 text-xl font-semibold text-gray-800">
              {post.title}
            </h3>
            <p className="mb-3 text-sm text-gray-500">
              By {post.author?.name} &middot;{" "}
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
            <p className="text-gray-700">{post.content}</p>
          </div>
        ))}
      </div>
    </>
  );
}
