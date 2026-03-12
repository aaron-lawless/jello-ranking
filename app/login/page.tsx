import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In — Superblog",
  description: "Sign in to your Superblog account",
};

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
        <h2 className="mb-2 text-2xl font-bold text-center text-gray-900">
          Sign In
        </h2>
        <p className="mb-6 text-center text-gray-500">
          Authentication will be added in Step 12.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Email
            </label>
            <div className="w-full h-10 bg-gray-100 border border-gray-300 rounded" />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="w-full h-10 bg-gray-100 border border-gray-300 rounded" />
          </div>
          <button
            disabled
            className="w-full py-2 text-gray-500 bg-gray-300 rounded cursor-not-allowed"
          >
            Sign In (coming soon)
          </button>
        </div>

        <p className="mt-4 text-sm text-center text-gray-500">
          Don&apos;t have an account?{" "}
          <span className="text-blue-500">Register</span>
        </p>
      </div>
    </div>
  );
}
