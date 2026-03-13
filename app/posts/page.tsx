"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const POSTS_PER_PAGE = 5;

type Author = {
  id: string;
  name: string | null;
  email: string;
};

type Post = {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  author: Author | null;
};

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const skip = (page - 1) * POSTS_PER_PAGE;

    fetch(`/api/posts?take=${POSTS_PER_PAGE}&skip=${skip}`)
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.posts);
        setTotal(data.total);
        setLoading(false);
      });
  }, [page]);

  const totalPages = Math.ceil(total / POSTS_PER_PAGE);

  return (
    <>
      <h2 className="mb-4 text-3xl font-bold text-gray-900">All Posts</h2>
      <p className="mb-8 text-gray-600">
        {total} posts &middot; Page {page} of {totalPages}
      </p>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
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
      )}

      <div className="flex items-center gap-4 mt-8">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page <= 1}
          className="px-4 py-2 text-sm font-medium text-white bg-teal-600 rounded hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          &larr; Previous
        </button>

        <span className="text-sm text-gray-600">
          Page {page} of {totalPages}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page >= totalPages}
          className="px-4 py-2 text-sm font-medium text-white bg-teal-600 rounded hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next &rarr;
        </button>
      </div>
    </>
  );
}
