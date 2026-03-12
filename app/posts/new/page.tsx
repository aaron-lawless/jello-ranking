import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create New Post — Superblog",
  description: "Write and publish a new blog post",
};

export default function NewPostPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl px-6 py-4 mx-auto">
          <h1 className="text-2xl font-bold text-gray-900">Superblog</h1>
        </div>
      </header>

      <main className="max-w-4xl px-6 py-12 mx-auto">
        <h2 className="mb-4 text-3xl font-bold text-gray-900">
          Create New Post
        </h2>
        <p className="mb-8 text-gray-600">
          The form to create a post will be here once we add Server Actions in
          Step 15.
        </p>

        <div className="p-6 bg-white rounded-lg shadow-md">
          <div className="space-y-4">
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Title
              </label>
              <div className="w-full h-10 bg-gray-100 border border-gray-300 rounded" />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Content
              </label>
              <div className="w-full h-32 bg-gray-100 border border-gray-300 rounded" />
            </div>
            <button
              disabled
              className="px-4 py-2 text-gray-500 bg-gray-300 rounded cursor-not-allowed"
            >
              Create Post (coming soon)
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
