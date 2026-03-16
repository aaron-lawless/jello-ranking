export function TechStack() {
  return (
    <div className="mb-12">
      <h2 className="mb-4 text-2xl font-bold text-gray-900">
        Technology Stack
      </h2>
      <div className="grid gap-4 text-sm text-gray-600 sm:grid-cols-2 lg:grid-cols-3">
        <ul className="space-y-1">
          <li>
            <strong>Next.js 16</strong> — App Router, Server Components
          </li>
          <li>
            <strong>React 19</strong> — Server & Client Components
          </li>
          <li>
            <strong>TypeScript</strong> — static type safety
          </li>
        </ul>
        <ul className="space-y-1">
          <li>
            <strong>Prisma ORM</strong> — type-safe database access
          </li>
          <li>
            <strong>PostgreSQL</strong> — relational database
          </li>
          <li>
            <strong>Prisma Accelerate</strong> — connection pooling
          </li>
        </ul>
        <ul className="space-y-1">
          <li>
            <strong>NextAuth.js v5</strong> — authentication
          </li>
          <li>
            <strong>Tailwind CSS</strong> — utility-first styling
          </li>
          <li>
            <strong>Vercel</strong> — deployment
          </li>
        </ul>
      </div>
    </div>
  );
}
