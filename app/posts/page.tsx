import { Metadata } from "next";
import { Suspense } from "react";
import PostList from "./PostList";

type Props = {
  searchParams: Promise<{ page?: string }>;
};

export const metadata: Metadata = {
  title: "All Posts",
  description:
    "Browse all blog posts. A fullstack blog built with Next.js, Prisma, and PostgreSQL.",
};

export default async function PostsPage({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);

  return (
    <>
      <h2 className="mb-4 text-3xl font-bold text-gray-900">All Posts</h2>

      <Suspense
        key={page}
        fallback={<p className="text-gray-500">Loading...</p>}
      >
        <PostList page={page} />
      </Suspense>
    </>
  );
}
