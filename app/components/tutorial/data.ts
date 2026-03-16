export const REPO_URL =
  "https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres";
export const TUTORIAL_URL = "https://hpweb.dev/learning/nextjs";

export const steps = [
  {
    step: 1,
    title: "Your First Next.js Page",
    slug: "project-setup-app-router",
  },
  { step: 2, title: "File-Based Routing", slug: "file-based-routing-pages" },
  {
    step: 3,
    title: "Layouts & Navigation",
    slug: "layouts-navigation-client-components",
  },
  {
    step: 4,
    title: "Introduction to Prisma ORM",
    slug: "prisma-orm-database-setup",
  },
  {
    step: 5,
    title: "Modeling Your Data",
    slug: "schema-design-models-migrations",
  },
  { step: 6, title: "Seeding Test Data", slug: "seeding-test-data" },
  {
    step: 7,
    title: "Connecting to the Database",
    slug: "prisma-client-singleton",
  },
  {
    step: 8,
    title: "Rendering Posts from the Database",
    slug: "rendering-posts-from-database",
  },
  {
    step: 9,
    title: "Advanced Prisma Queries",
    slug: "advanced-prisma-queries",
  },
  { step: 10, title: "Dynamic Routes", slug: "dynamic-routes" },
  { step: 11, title: "Building an API", slug: "api-route-handlers" },
  {
    step: 12,
    title: "Client Components & Pagination",
    slug: "client-components-pagination",
  },
  {
    step: 13,
    title: "Adding Authentication",
    slug: "authentication-nextauth-setup",
  },
  { step: 14, title: "Login & Register", slug: "login-register-forms" },
  {
    step: 15,
    title: "Session & Protected UI",
    slug: "session-protected-routes-middleware",
  },
  {
    step: 16,
    title: "Creating Posts",
    slug: "creating-posts-server-actions",
  },
  { step: 17, title: "Deleting Posts", slug: "deleting-posts" },
  {
    step: 18,
    title: "Deploy to Vercel",
    slug: "deploy-vercel-prisma-postgres",
  },
  {
    step: 19,
    title: "Updating Posts",
    slug: "updating-posts-server-actions",
  },
  {
    step: 20,
    title: "Refactoring Pagination",
    slug: "refactoring-pagination-server-components-suspense",
  },
  {
    step: 21,
    title: "The use() Hook in Practice",
    slug: "use-hook-suspense-server-client-streaming",
  },
  {
    step: 22,
    title: "Middleware to Proxy Migration",
    slug: "middleware-to-proxy-migration",
  },
  {
    step: 23,
    title: "Error Handling",
    slug: "error-handling-not-found",
  },
  {
    step: 24,
    title: "Loading UI & Skeletons",
    slug: "loading-ui-skeletons",
  },
  {
    step: 25,
    title: "Dynamic Metadata & SEO",
    slug: "dynamic-metadata-seo",
  },
  {
    step: 26,
    title: "Search & Filtering",
    slug: "search-filtering-searchparams",
  },
  {
    step: 27,
    title: "useActionState for Forms",
    slug: "useactionstate-form-handling",
  },
  {
    step: 28,
    title: "Input Validation with Zod",
    slug: "zod-validation",
  },
  {
    step: 29,
    title: "Image Optimization",
    slug: "image-optimization-next-image",
  },
  {
    step: 30,
    title: "Profiling Queries with Prisma Query Insights",
    slug: "prisma-optimize-query-insights",
  },
  {
    step: 31,
    title: "Next.js 16 File Conventions",
    slug: "nextjs-file-conventions-reference",
  },
];

export const commands = [
  {
    command: "pnpm create next-app@latest",
    purpose: "Scaffold a new Next.js project",
    steps: [1],
  },
  {
    command: "pnpm dev",
    purpose: "Start dev server with Turbopack",
    steps: [1],
  },
  {
    command: "pnpm add @prisma/client @prisma/adapter-pg",
    purpose: "Install Prisma client and adapter",
    steps: [4],
  },
  {
    command: "pnpm add -D prisma tsx",
    purpose: "Install Prisma CLI and tsx runner",
    steps: [4],
  },
  {
    command: "npx prisma init",
    purpose: "Initialize Prisma in the project",
    steps: [4],
  },
  {
    command: "npx prisma init --db",
    purpose: "Initialize Prisma and create a Prisma Postgres database",
    steps: [4],
  },
  {
    command: "npx prisma generate",
    purpose: "Generate the Prisma Client",
    steps: [4, 6],
  },
  {
    command: "npx prisma studio",
    purpose: "Open database GUI in browser",
    steps: [4, 5, 6],
  },
  {
    command: "npx prisma migrate dev --name <name>",
    purpose: "Create and apply a migration",
    steps: [5, 6],
  },
  {
    command: "npx prisma db pull",
    purpose: "Pull schema from live database",
    steps: [5, 6],
  },
  {
    command: "pnpm add bcryptjs",
    purpose: "Install bcrypt for password hashing",
    steps: [6],
  },
  {
    command: "npx prisma db seed",
    purpose: "Seed database with test data",
    steps: [6, 8],
  },
  {
    command: "npx prisma migrate reset",
    purpose: "Reset, re-migrate, and re-seed",
    steps: [6],
  },
  {
    command: "pnpm add next-auth@beta",
    purpose: "Install NextAuth.js",
    steps: [13],
  },
  {
    command: "openssl rand -base64 32",
    purpose: "Generate a secure AUTH_SECRET",
    steps: [13, 18],
  },
  {
    command: "npx prisma migrate deploy",
    purpose: "Apply pending migrations (production)",
    steps: [6, 18],
  },
];
