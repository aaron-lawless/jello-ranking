import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AuthorPosts from "./AuthorPosts";
import DeleteButton from "./DeleteButton";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await prisma.post.findUnique({
    where: { id: Number(id) },
    include: { author: true },
  });

  if (!post) {
    return { title: "Post Not Found" };
  }

  const description = post.content
    ? post.content.slice(0, 160)
    : "Read this post on NextJs-FullStack-App-Blog-APP";

  return {
    title: post.title,
    description,
    openGraph: {
      title: post.title,
      description,
      type: "article",
      authors: post.author?.name ? [post.author.name] : undefined,
      publishedTime: post.createdAt.toISOString(),
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { id } = await params;
  const session = await auth();

  const post = await prisma.post.findUnique({
    where: { id: Number(id) },
    include: { author: true },
  });

  if (!post) {
    notFound();
  }

  const isAuthor = session?.user?.email === post.author?.email;

  // Start the query but do NOT await — pass the promise to the client
  const authorPostsPromise = prisma.post.findMany({
    where: {
      authorId: post.authorId,
      id: { not: post.id },
    },
    orderBy: { createdAt: "desc" },
    select: { id: true, title: true, createdAt: true },
  });

  return (
    <>
      <Link
        href="/posts"
        className="inline-block mb-6 text-sm text-teal-600 hover:text-teal-700"
      >
        &larr; Back to all posts
      </Link>

      <article className="p-8 bg-white rounded-lg shadow-md">
        <div className="flex items-start justify-between mb-2">
          <h2 className="text-3xl font-bold text-gray-900">{post.title}</h2>
          {isAuthor && (
            <div className="flex items-center gap-2">
              <Link
                href={`/posts/${post.id}/edit`}
                className="px-3 py-1 text-sm text-teal-600 border border-teal-300 rounded hover:bg-teal-50"
              >
                Edit
              </Link>
              <DeleteButton postId={post.id} />
            </div>
          )}
        </div>
        <p className="mb-6 text-sm text-gray-500">
          By {post.author?.name ?? "Unknown"} &middot;{" "}
          {new Date(post.createdAt).toLocaleDateString()}
        </p>
        <div className="prose text-gray-700 max-w-none">
          <p>{post.content}</p>
        </div>
      </article>

      <Suspense
        fallback={
          <p className="mt-8 text-sm text-gray-400">Loading more posts...</p>
        }
      >
        <AuthorPosts
          promise={authorPostsPromise}
          authorName={post.author?.name ?? "Unknown"}
        />
      </Suspense>
    </>
  );
}
