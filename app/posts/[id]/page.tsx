import prisma from "@/lib/prisma";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await prisma.post.findUnique({
    where: { id: Number(id) },
  });

  return {
    title: post ? `${post.title} — Superblog` : "Post Not Found",
  };
}

export default async function PostPage({ params }: Props) {
  const { id } = await params;

  const post = await prisma.post.findUnique({
    where: { id: Number(id) },
    include: { author: true },
  });

  if (!post) {
    notFound();
  }

  return (
    <>
      <Link
        href="/posts"
        className="inline-block mb-6 text-sm text-teal-600 hover:text-teal-700"
      >
        &larr; Back to all posts
      </Link>

      <article className="p-8 bg-white rounded-lg shadow-md">
        <h2 className="mb-2 text-3xl font-bold text-gray-900">{post.title}</h2>
        <p className="mb-6 text-sm text-gray-500">
          By {post.author?.name ?? "Unknown"} &middot;{" "}
          {new Date(post.createdAt).toLocaleDateString()}
        </p>
        <div className="prose text-gray-700 max-w-none">
          <p>{post.content}</p>
        </div>
      </article>
    </>
  );
}
