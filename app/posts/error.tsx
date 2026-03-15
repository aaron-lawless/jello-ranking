"use client";

export default function PostsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="py-16 text-center">
      <h2 className="mb-2 text-2xl font-bold text-red-600">
        Something went wrong
      </h2>
      <h2 className="text-lg text-gray-700">
        {error.message && `${error.message}`}
      </h2>
      <p className="mb-6 text-gray-500">
        We couldn&apos;t load the posts. This might be a temporary issue.
      </p>
      <button
        onClick={() => reset()}
        className="px-6 py-2 text-white bg-teal-600 rounded hover:bg-teal-700"
      >
        Try Again
      </button>
    </div>
  );
}
