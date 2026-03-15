"use client";

import Link from "next/link";
import { use, useState } from "react";

type Post = {
  id: number;
  title: string;
  createdAt: Date;
};

type Props = {
  promise: Promise<Post[]>;
  authorName: string;
};

export default function AuthorPosts({ promise, authorName }: Props) {
  const posts = use(promise);
  const [expanded, setExpanded] = useState(false);

  if (posts.length === 0) {
    return null;
  }

  const displayed = expanded ? posts : posts.slice(0, 3);

  return (
    <div className="p-6 mt-8 border border-gray-200 rounded-lg bg-gray-50">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">
        More by {authorName}
      </h3>

      <ul className="space-y-2">
        {displayed.map((post) => (
          <li key={post.id}>
            <Link
              href={`/posts/${post.id}`}
              className="text-teal-600 hover:text-teal-700 hover:underline"
            >
              {post.title}
            </Link>
            <span className="ml-2 text-xs text-gray-400">
              {new Date(post.createdAt).toLocaleDateString()}
            </span>
          </li>
        ))}
      </ul>

      {posts.length > 3 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-3 text-sm font-medium text-teal-600 hover:text-teal-700"
        >
          {expanded ? "Show less" : `Show all ${posts.length} posts`}
        </button>
      )}
    </div>
  );
}
