import prisma from "@/lib/prisma";
import Link from "next/link";

const POSTS_PER_PAGE = 5;

type Props = {
  page: number;
  query: string;
};

export default async function PostList({ page, query }: Props) {
  const skip = (page - 1) * POSTS_PER_PAGE;

  const where = query
    ? {
        title: {
          contains: query,
          mode: "insensitive" as const,
        },
      }
    : {};

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where,
      include: { author: true },
      orderBy: { createdAt: "desc" },
      take: POSTS_PER_PAGE,
      skip,
    }),
    prisma.post.count({ where }),
  ]);

  const totalPages = Math.ceil(total / POSTS_PER_PAGE);

  if (posts.length === 0) {
    return (
      <p className="text-gray-500">
        {query ? `No posts found for "${query}".` : "No posts yet."}
      </p>
    );
  }

  return (
    <>
      <p className="mb-8 text-gray-600">
        {query && <span>Results for &ldquo;{query}&rdquo; &middot; </span>}
        {total} {total === 1 ? "post" : "posts"} &middot; Page {page} of{" "}
        {totalPages}
      </p>

      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="p-6 bg-white rounded-lg shadow-md">
            <Link href={`/posts/${post.id}`}>
              <h3 className="mb-1 text-xl font-semibold text-teal-600 hover:text-teal-700">
                {post.title}
              </h3>
            </Link>
            <p className="mb-3 text-sm text-gray-500">
              By {post.author?.name ?? "Unknown"} &middot;{" "}
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
            <p className="text-gray-700">{post.content}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-4 mt-8">
        {page > 1 ? (
          <Link
            href={`/posts?${new URLSearchParams({ ...(query && { q: query }), page: String(page - 1) })}`}
            className="px-4 py-2 text-sm font-medium text-white bg-teal-600 rounded hover:bg-teal-700"
          >
            &larr; Previous
          </Link>
        ) : (
          <span />
        )}

        <span className="text-sm text-gray-600">
          Page {page} of {totalPages}
        </span>

        {page < totalPages ? (
          <Link
            href={`/posts?${new URLSearchParams({ ...(query && { q: query }), page: String(page + 1) })}`}
            className="px-4 py-2 text-sm font-medium text-white bg-teal-600 rounded hover:bg-teal-700"
          >
            Next &rarr;
          </Link>
        ) : (
          <span />
        )}
      </div>
    </>
  );
}
