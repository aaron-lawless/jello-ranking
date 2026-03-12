import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Posts — Superblog",
  description: "Browse all blog posts on Superblog",
};

export default function PostsPage() {
  return (
    <>
      <h2 className="mb-4 text-3xl font-bold text-gray-900">All Posts</h2>
      <p className="mb-8 text-gray-600">
        Posts will appear here once we connect to the database.
      </p>

      <div className="p-6 bg-white rounded-lg shadow-md">
        <p className="italic text-gray-400">
          No posts yet. Check back after Step 8!
        </p>
      </div>
    </>
  );
}
