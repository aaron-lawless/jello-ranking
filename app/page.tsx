export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl px-6 py-4 mx-auto">
          <h1 className="text-2xl font-bold text-gray-900">Superblog</h1>
        </div>
      </header>

      <main className="max-w-4xl px-6 py-12 mx-auto">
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
      </main>

      <footer className="max-w-4xl px-6 py-8 mx-auto text-sm text-center text-gray-400">
        Built with Next.js 16, React 19, Prisma & NextAuth.js
      </footer>
    </div>
  );
}
