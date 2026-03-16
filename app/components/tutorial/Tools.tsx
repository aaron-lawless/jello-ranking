export function Tools() {
  return (
    <div className="mb-12">
      <h2 className="mb-4 text-2xl font-bold text-gray-900">Tools</h2>
      <ul className="grid gap-1 text-sm text-gray-600 sm:grid-cols-2 lg:grid-cols-3">
        <li>Turbopack (dev server)</li>
        <li>Prisma Studio</li>
        <li>Postico (Postgres GUI)</li>
        <li>VS Code Prisma Extension</li>
        <li>
          <a
            href="https://prismabuilder.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-600 hover:underline"
          >
            PrismaBuilder.io
          </a>
        </li>
        <li>
          <a
            href="https://www.prisma.io/docs/query-insights"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-600 hover:underline"
          >
            Query Insights
          </a>
        </li>
        <li>
          <a
            href="https://prisma.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-600 hover:underline"
          >
            prisma.io
          </a>
        </li>
      </ul>
    </div>
  );
}
