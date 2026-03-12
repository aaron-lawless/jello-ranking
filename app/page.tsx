export default function Home() {
  return (
    <>
      <h2 className="mb-4 text-4xl font-bold text-gray-900">
        Welcome to Superblog
      </h2>
      <p className="mb-8 text-lg text-gray-600">
        A full-stack blog application built with Next.js, Prisma, and
        NextAuth.js. We are building this step by step.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h3 className="mb-2 text-lg font-semibold text-gray-800">
            📝 Blog Posts
          </h3>
          <p className="text-gray-600">
            Create, read, and delete blog posts. Coming once we connect to the
            database.
          </p>
        </div>

        <div className="p-6 bg-white rounded-lg shadow-md">
          <h3 className="mb-2 text-lg font-semibold text-gray-800">
            🔐 Authentication
          </h3>
          <p className="text-gray-600">
            User registration and login with NextAuth.js. Coming in a later
            step.
          </p>
        </div>
      </div>
    </>
  );
}
