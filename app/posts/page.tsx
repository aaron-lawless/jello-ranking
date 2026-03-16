import type { Metadata } from "next";
import { Suspense } from "react";
import PostList from "./PostList";
import SearchBar from "./SearchBar";

export const metadata: Metadata = {
  title: "All Posts",
  description:
    "Browse all blog posts. A fullstack blog built with Next.js, Prisma, and PostgreSQL.",
};

type Props = {
  searchParams: Promise<{ page?: string; q?: string }>;
};

export default async function PostsPage({ searchParams }: Props) {
  const { page: pageParam, q } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);
  const query = q ?? "";

  return (
    <>
      <h2 className="mb-4 text-3xl font-bold text-gray-900">All Posts</h2>

      <Suspense fallback={null}>
        <SearchBar />
      </Suspense>

      <Suspense
        key={`${query}-${page}`}
        fallback={<p className="text-gray-500">Loading...</p>}
      >
        <PostList page={page} query={query} />
      </Suspense>
    </>
  );
}
