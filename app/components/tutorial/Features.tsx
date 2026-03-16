export function Features() {
  return (
    <div className="grid gap-6 mb-12 md:grid-cols-2">
      <div className="p-6 bg-white rounded-lg shadow-md">
        <h3 className="mb-2 text-lg font-semibold text-gray-800">Blog Posts</h3>
        <p className="text-gray-600">
          Create, read, update, and delete blog posts stored in a PostgreSQL
          database via Prisma ORM.
        </p>
      </div>
      <div className="p-6 bg-white rounded-lg shadow-md">
        <h3 className="mb-2 text-lg font-semibold text-gray-800">
          Authentication
        </h3>
        <p className="text-gray-600">
          Register and sign in with NextAuth.js v5. Passwords are hashed with
          bcrypt. Sessions use JWT.
        </p>
      </div>
      <div className="p-6 bg-white rounded-lg shadow-md">
        <h3 className="mb-2 text-lg font-semibold text-gray-800">
          Server Actions
        </h3>
        <p className="text-gray-600">
          Create and delete posts using Server Actions — no API routes needed
          for mutations.
        </p>
      </div>
      <div className="p-6 bg-white rounded-lg shadow-md">
        <h3 className="mb-2 text-lg font-semibold text-gray-800">
          Route Protection
        </h3>
        <p className="text-gray-600">
          Middleware protects authenticated routes. Only post owners can delete
          their own posts.
        </p>
      </div>
    </div>
  );
}
