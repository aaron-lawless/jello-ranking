import Link from "next/link";

export default function PostNotFound() {
  return (
    <div className="py-16 text-center">
      <h2 className="mb-2 text-4xl font-bold text-gray-300">404</h2>
      <h3 className="mb-4 text-xl font-semibold text-gray-800">
        Post Not Found
      </h3>
      <p className="mb-6 text-gray-500">
        The post you are looking for does not exist or has been deleted.
      </p>
      <Link
        href="/posts"
        className="inline-block px-6 py-2 text-white bg-teal-600 rounded hover:bg-teal-700"
      >
        Browse All Posts
      </Link>
    </div>
  );
}
