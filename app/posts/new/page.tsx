import { createPost } from "@/app/actions";
import { auth } from "@/auth";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Create New Post — NextJs-FullStack-App-Blog-APP",
  description: "Write and publish a new blog post",
};

export default async function NewPostPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <>
      <h2 className="mb-4 text-3xl font-bold text-gray-900">Create New Post</h2>
      <p className="mb-8 text-gray-600">Signed in as {session.user?.email}</p>

      <form action={createPost} className="p-6 bg-white rounded-lg shadow-md">
        <div className="space-y-4">
          <div>
            <label
              htmlFor="title"
              className="block mb-1 text-sm font-medium text-gray-700"
            >
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Your post title"
            />
          </div>

          <div>
            <label
              htmlFor="content"
              className="block mb-1 text-sm font-medium text-gray-700"
            >
              Content
            </label>
            <textarea
              id="content"
              name="content"
              required
              rows={8}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Write your post content..."
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 text-white bg-teal-600 rounded hover:bg-teal-700"
          >
            Create Post
          </button>
        </div>
      </form>
    </>
  );
}
