import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import Link from "next/link";

export const metadata = {
  title:
    "NextJs-FullStack-App-Blog — Fullstack Next.js 16 CRUD App with React 19, Prisma & Postgres",
  description:
    "A fullstack blog application built with Next.js 16, React 19, Prisma ORM, PostgreSQL, NextAuth.js, Server Actions, and TypeScript. Register, sign in, create, update, and delete posts.",
};

const REPO_URL =
  "https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres";
const TUTORIAL_URL = "https://hpweb.dev/learning/nextjs";

const steps = [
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
];

const commands = [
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

export default async function Home() {
  const session = await auth();
  const postCount = await prisma.post.count();
  const userCount = await prisma.user.count();

  return (
    <>
      {/* Author */}
      <p className="mb-4 text-sm font-bold text-gray-700">
        Created by{" "}
        <a
          href="https://hpweb.dev/about"
          target="_blank"
          rel="noopener noreferrer"
          className="text-teal-600 underline hover:text-teal-800"
        >
          Hamed Panjeh
        </a>
      </p>

      {/* Hero */}
      <h1 className="mb-2 text-4xl font-bold text-gray-900">
        {session
          ? `Welcome back, ${session.user?.name || session.user?.email}!`
          : "Welcome to NextJs-FullStack-App-Blog-APP"}
      </h1>
      <p className="mb-4 text-lg text-gray-600">
        A fullstack blog application built with Next.js 16, React 19, Prisma
        ORM, PostgreSQL, and NextAuth.js — with TypeScript, Tailwind CSS, Server
        Actions, and JWT authentication.
      </p>
      <p className="inline-block px-4 py-2 mb-4 text-sm text-teal-800 border border-teal-200 rounded-md bg-teal-50">
        Want to build this app from scratch?{" "}
        <a
          href={TUTORIAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-teal-600 underline hover:text-teal-800"
        >
          Follow the 30-step tutorial series
        </a>
      </p>

      {/* Quick actions */}
      {session ? (
        <p className="mb-8 text-sm text-gray-500">
          You are signed in as <strong>{session.user?.email}</strong>. You can{" "}
          <Link href="/posts/new" className="text-teal-600 hover:underline">
            create a new post
          </Link>{" "}
          or{" "}
          <Link href="/posts" className="text-teal-600 hover:underline">
            browse all posts
          </Link>
          .
        </p>
      ) : (
        <p className="mb-8 text-sm text-gray-500">
          <Link href="/register" className="text-teal-600 hover:underline">
            Create an account
          </Link>{" "}
          or{" "}
          <Link href="/login" className="text-teal-600 hover:underline">
            sign in
          </Link>{" "}
          to create and manage blog posts and do experiment with a NextJs
          fullstack app!
        </p>
      )}

      {/* Stats */}
      <div className="flex gap-4 mb-8">
        <div className="px-6 py-4 text-center rounded-lg bg-blue-50">
          <p className="text-3xl font-bold text-blue-600">{postCount}</p>
          <p className="text-sm text-blue-700">Posts</p>
        </div>
        <div className="px-6 py-4 text-center rounded-lg bg-green-50">
          <p className="text-3xl font-bold text-green-600">{userCount}</p>
          <p className="text-sm text-green-700">Users</p>
        </div>
      </div>

      {/* Features */}
      <div className="grid gap-6 mb-12 md:grid-cols-2">
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h3 className="mb-2 text-lg font-semibold text-gray-800">
            Blog Posts
          </h3>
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
            Middleware protects authenticated routes. Only post owners can
            delete their own posts.
          </p>
        </div>
      </div>

      {/* Tech stack */}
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

      {/* Tools */}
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

      {/* Next.js Features */}
      <div className="mb-12">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">
          Next.js Features Covered
        </h2>
        <div className="grid gap-4 text-sm text-gray-600 sm:grid-cols-2 lg:grid-cols-3">
          <ul className="space-y-1">
            <li>
              <strong>App Router</strong> — file-based routing
            </li>
            <li>
              <strong>Server Components</strong> — default rendering
            </li>
            <li>
              <strong>Client Components</strong> — &quot;use client&quot;
              directive
            </li>
            <li>
              <strong>Layouts</strong> — shared UI with layout.tsx
            </li>
            <li>
              <strong>Dynamic Routes</strong> — [id] segments
            </li>
            <li>
              <strong>Route Handlers</strong> — API endpoints
            </li>
            <li>
              <strong>Server Actions</strong> — form mutations
            </li>
          </ul>
          <ul className="space-y-1">
            <li>
              <strong>Proxy (Middleware)</strong> — route protection
            </li>
            <li>
              <strong>Streaming & Suspense</strong> — progressive rendering
            </li>
            <li>
              <strong>loading.tsx</strong> — skeleton loading states
            </li>
            <li>
              <strong>error.tsx</strong> — error boundaries
            </li>
            <li>
              <strong>not-found.tsx</strong> — custom 404 pages
            </li>
            <li>
              <strong>generateMetadata</strong> — dynamic SEO
            </li>
            <li>
              <strong>Open Graph tags</strong> — social sharing
            </li>
          </ul>
          <ul className="space-y-1">
            <li>
              <strong>searchParams</strong> — URL-based state
            </li>
            <li>
              <strong>next/image</strong> — image optimization
            </li>
            <li>
              <strong>next/link</strong> — client-side navigation
            </li>
            <li>
              <strong>next/navigation</strong> — redirect, notFound, useRouter,
              usePathname
            </li>
            <li>
              <strong>next/font</strong> — font optimization
            </li>
            <li>
              <strong>Title template</strong> — consistent page titles
            </li>
            <li>
              <strong>remotePatterns</strong> — external image config
            </li>
          </ul>
        </div>
      </div>

      {/* React Features */}
      <div className="mb-12">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">
          React 19 Features Covered
        </h2>
        <div className="grid gap-4 text-sm text-gray-600 sm:grid-cols-2">
          <ul className="space-y-1">
            <li>
              <strong>Server Components</strong> — async components with direct
              data access
            </li>
            <li>
              <strong>Client Components</strong> — interactive UI with hooks
            </li>
            <li>
              <strong>use() hook</strong> — read promises during render
            </li>
            <li>
              <strong>useActionState</strong> — form state with server actions
            </li>
            <li>
              <strong>useFormStatus</strong> — pending state for forms
            </li>
            <li>
              <strong>&lt;Suspense&gt;</strong> — loading boundaries & streaming
            </li>
          </ul>
          <ul className="space-y-1">
            <li>
              <strong>useState</strong> — client-side state management
            </li>
            <li>
              <strong>useEffect</strong> — side effects & data fetching
            </li>
            <li>
              <strong>useSession</strong> — client-side session access
            </li>
            <li>
              <strong>useRouter</strong> — programmatic navigation
            </li>
            <li>
              <strong>useSearchParams</strong> — reading URL search params
            </li>
            <li>
              <strong>useRef</strong> — mutable refs (debounce timers)
            </li>
            <li>
              <strong>form action</strong> — server action as form handler
            </li>
          </ul>
        </div>
      </div>

      {/* How it was built */}
      <div className="mb-12">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">
          How This App Was Built
        </h2>
        <p className="mb-4 text-sm text-gray-600">
          This application was created following a{" "}
          <a
            href={TUTORIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-600 hover:underline"
          >
            29-step tutorial series
          </a>
          . Each step builds on the previous one — from an empty Next.js project
          to a fully deployed CRUD application with authentication.
        </p>
        <p className="mb-6 text-sm text-gray-600">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-600 hover:underline"
          >
            View the source code on GitHub
          </a>{" "}
          — each step has its own branch.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600 border border-gray-200 rounded">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 py-2 font-semibold text-gray-700">Step</th>
                <th className="px-3 py-2 font-semibold text-gray-700">Topic</th>
                <th className="px-3 py-2 font-semibold text-gray-700">Links</th>
              </tr>
            </thead>
            <tbody>
              {steps.map((s) => (
                <tr key={s.step} className="border-t border-gray-100">
                  <td className="px-3 py-2 font-mono text-xs text-gray-400">
                    {String(s.step).padStart(2, "0")}
                  </td>
                  <td className="px-3 py-2">{s.title}</td>
                  <td className="px-3 py-2 space-x-3">
                    <a
                      href={`${TUTORIAL_URL}/${s.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-600 hover:underline"
                    >
                      Tutorial
                    </a>
                    {s.step !== 9 && s.step !== 30 && (
                      <a
                        href={`${REPO_URL}/tree/step${s.step}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-600 hover:underline"
                      >
                        Branch
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Commands Reference */}
      <div className="mb-12">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">
          Commands Reference
        </h2>
        <p className="mb-4 text-sm text-gray-600">
          All terminal commands used throughout the tutorial series.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600 border border-gray-200 rounded">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 py-2 font-semibold text-gray-700">
                  Command
                </th>
                <th className="px-3 py-2 font-semibold text-gray-700">
                  Purpose
                </th>
                <th className="px-3 py-2 font-semibold text-gray-700">
                  Tutorial Step(s)
                </th>
              </tr>
            </thead>
            <tbody>
              {commands.map((c, i) => (
                <tr key={i} className="border-t border-gray-100">
                  <td className="px-3 py-2 font-mono text-xs">{c.command}</td>
                  <td className="px-3 py-2">{c.purpose}</td>
                  <td className="px-3 py-2 space-x-1">
                    {c.steps.map((stepNum) => {
                      const s = steps.find((st) => st.step === stepNum);
                      return s ? (
                        <a
                          key={stepNum}
                          href={`${TUTORIAL_URL}/${s.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-teal-600 hover:underline"
                        >
                          Step {stepNum}
                        </a>
                      ) : (
                        <span key={stepNum}>Step {stepNum}</span>
                      );
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
