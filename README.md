# NextJs-FullStack-App-Blog-APP — Fullstack Next.js CRUD Application

A fullstack blog application built with **Next.js 16**, **React 19**, **Prisma ORM**, **PostgreSQL**, and **NextAuth.js**. Users can register, sign in, create, update, and delete their own posts — all with server-side rendering, Server Actions, and JWT authentication.

**Live tutorial:** [hpweb.dev/learning/nextjs](https://hpweb.dev/learning/nextjs)

**Live Deployed App** [fullstack-nextjs-react-prisma-postg](https://fullstack-nextjs-react-prisma-postg.vercel.app/)

## Tutorial Steps: 31-Part Series

## Technologies

| Category           | Stack                                                       |
| ------------------ | ----------------------------------------------------------- |
| **Framework**      | Next.js 16 (App Router), React 19                           |
| **Language**       | TypeScript                                                  |
| **Database**       | PostgreSQL (Prisma Postgres)                                |
| **ORM**            | Prisma (with Prisma Accelerate)                             |
| **Query Insights** | Prisma Query Insights (built into Prisma Postgres)          |
| **Authentication** | NextAuth.js v5 (Auth.js), Credentials Provider, bcrypt, JWT |
| **Styling**        | Tailwind CSS                                                |
| **Deployment**     | Vercel                                                      |
| **Dev Server**     | Turbopack                                                   |

## Getting Started

```bash
# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env
# Fill in DATABASE_URL, AUTH_SECRET, etc.

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Seed the database
npx prisma db seed

# Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tutorial Steps & Branches

This project was built step-by-step following the [Next.js 16 Tutorial Series](https://hpweb.dev/learning/nextjs). Each step has its own Git branch:

| Step | Topic                                        | Tutorial                                                                                    | Branch                                                                                           |
| ---- | -------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 1    | Your First Next.js Page                      | [Read](https://hpweb.dev/learning/nextjs/project-setup-app-router)                          | [`step1`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step1)   |
| 2    | File-Based Routing                           | [Read](https://hpweb.dev/learning/nextjs/file-based-routing-pages)                          | [`step2`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step2)   |
| 3    | Layouts & Navigation                         | [Read](https://hpweb.dev/learning/nextjs/layouts-navigation-client-components)              | [`step3`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step3)   |
| 4    | Introduction to Prisma ORM                   | [Read](https://hpweb.dev/learning/nextjs/prisma-orm-database-setup)                         | [`step4`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step4)   |
| 5    | Modeling Your Data                           | [Read](https://hpweb.dev/learning/nextjs/schema-design-models-migrations)                   | [`step5`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step5)   |
| 6    | Seeding Test Data                            | [Read](https://hpweb.dev/learning/nextjs/seeding-test-data)                                 | [`step6`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step6)   |
| 7    | Connecting to the Database                   | [Read](https://hpweb.dev/learning/nextjs/prisma-client-singleton)                           | [`step7`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step7)   |
| 8    | Rendering Posts from the Database            | [Read](https://hpweb.dev/learning/nextjs/rendering-posts-from-database)                     | [`step8`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step8)   |
| 9    | Advanced Prisma Queries                      | [Read](https://hpweb.dev/learning/nextjs/advanced-prisma-queries)                           | —                                                                                                |
| 10   | Dynamic Routes                               | [Read](https://hpweb.dev/learning/nextjs/dynamic-routes)                                    | [`step10`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step10) |
| 11   | Building an API                              | [Read](https://hpweb.dev/learning/nextjs/api-route-handlers)                                | [`step11`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step11) |
| 12   | Client Components & Pagination               | [Read](https://hpweb.dev/learning/nextjs/client-components-pagination)                      | [`step12`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step12) |
| 13   | Adding Authentication                        | [Read](https://hpweb.dev/learning/nextjs/authentication-nextauth-setup)                     | [`step13`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step13) |
| 14   | Login & Register                             | [Read](https://hpweb.dev/learning/nextjs/login-register-forms)                              | [`step14`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step14) |
| 15   | Session & Protected UI                       | [Read](https://hpweb.dev/learning/nextjs/session-protected-routes-middleware)               | [`step15`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step15) |
| 16   | Creating Posts                               | [Read](https://hpweb.dev/learning/nextjs/creating-posts-server-actions)                     | [`step16`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step16) |
| 17   | Deleting Posts                               | [Read](https://hpweb.dev/learning/nextjs/deleting-posts)                                    | [`step17`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step17) |
| 18   | Deploy to Vercel                             | [Read](https://hpweb.dev/learning/nextjs/deploy-vercel-prisma-postgres)                     | [`step18`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step18) |
| 19   | Updating Posts                               | [Read](https://hpweb.dev/learning/nextjs/updating-posts-server-actions)                     | [`step19`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step19) |
| 20   | Refactoring Pagination                       | [Read](https://hpweb.dev/learning/nextjs/refactoring-pagination-server-components-suspense) | [`step20`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step20) |
| 21   | The use() Hook in Practice                   | [Read](https://hpweb.dev/learning/nextjs/use-hook-suspense-server-client-streaming)         | [`step21`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step21) |
| 22   | Middleware to Proxy Migration                | [Read](https://hpweb.dev/learning/nextjs/middleware-to-proxy-migration)                     | [`step22`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step22) |
| 23   | Error Handling                               | [Read](https://hpweb.dev/learning/nextjs/error-handling-not-found)                          | [`step23`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step23) |
| 24   | Loading UI & Skeletons                       | [Read](https://hpweb.dev/learning/nextjs/loading-ui-skeletons)                              | [`step24`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step24) |
| 25   | Dynamic Metadata & SEO                       | [Read](https://hpweb.dev/learning/nextjs/dynamic-metadata-seo)                              | [`step25`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step25) |
| 26   | Search & Filtering                           | [Read](https://hpweb.dev/learning/nextjs/search-filtering-searchparams)                     | [`step26`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step26) |
| 27   | useActionState for Forms                     | [Read](https://hpweb.dev/learning/nextjs/useactionstate-form-handling)                      | [`step27`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step27) |
| 28   | Input Validation with Zod                    | [Read](https://hpweb.dev/learning/nextjs/zod-validation)                                    | [`step28`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step28) |
| 29   | Image Optimization                           | [Read](https://hpweb.dev/learning/nextjs/image-optimization-next-image)                     | [`step29`](https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres/tree/step29) |
| 30   | Profiling Queries with Prisma Query Insights | [Read](https://hpweb.dev/learning/nextjs/prisma-optimize-query-insights)                    | —                                                                                                |
| 31   | Next.js 16 File Conventions                  | [Read](https://hpweb.dev/learning/nextjs/nextjs-file-conventions-reference)                 | —                                                                                                |

## Commands Reference

All terminal commands used throughout the tutorial series.

| Command                                      | Purpose                                                 | Tutorial Step(s)                                                                                                                                                                                                  |
| -------------------------------------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm create next-app@latest`                | Scaffold a new Next.js project                          | [Step 1](https://hpweb.dev/learning/nextjs/project-setup-app-router)                                                                                                                                              |
| `pnpm dev`                                   | Start dev server with Turbopack                         | [Step 1](https://hpweb.dev/learning/nextjs/project-setup-app-router)                                                                                                                                              |
| `pnpm add @prisma/client @prisma/adapter-pg` | Install Prisma client and adapter                       | [Step 4](https://hpweb.dev/learning/nextjs/prisma-orm-database-setup)                                                                                                                                             |
| `pnpm add -D prisma tsx`                     | Install Prisma CLI and tsx runner                       | [Step 4](https://hpweb.dev/learning/nextjs/prisma-orm-database-setup)                                                                                                                                             |
| `npx prisma init`                            | Initialize Prisma in the project                        | [Step 4](https://hpweb.dev/learning/nextjs/prisma-orm-database-setup)                                                                                                                                             |
| `npx prisma init --db`                       | Initialize Prisma and create a Prisma Postgres database | [Step 4](https://hpweb.dev/learning/nextjs/prisma-orm-database-setup)                                                                                                                                             |
| `npx prisma generate`                        | Generate the Prisma Client                              | [Step 4](https://hpweb.dev/learning/nextjs/prisma-orm-database-setup), [Step 6](https://hpweb.dev/learning/nextjs/seeding-test-data)                                                                              |
| `npx prisma studio`                          | Open database GUI in browser                            | [Step 4](https://hpweb.dev/learning/nextjs/prisma-orm-database-setup), [Step 5](https://hpweb.dev/learning/nextjs/schema-design-models-migrations), [Step 6](https://hpweb.dev/learning/nextjs/seeding-test-data) |
| `npx prisma migrate dev --name <name>`       | Create and apply a migration                            | [Step 5](https://hpweb.dev/learning/nextjs/schema-design-models-migrations), [Step 6](https://hpweb.dev/learning/nextjs/seeding-test-data)                                                                        |
| `npx prisma db pull`                         | Pull schema from live database                          | [Step 5](https://hpweb.dev/learning/nextjs/schema-design-models-migrations), [Step 6](https://hpweb.dev/learning/nextjs/seeding-test-data)                                                                        |
| `pnpm add bcryptjs`                          | Install bcrypt for password hashing                     | [Step 6](https://hpweb.dev/learning/nextjs/seeding-test-data)                                                                                                                                                     |
| `npx prisma db seed`                         | Seed database with test data                            | [Step 6](https://hpweb.dev/learning/nextjs/seeding-test-data), [Step 8](https://hpweb.dev/learning/nextjs/rendering-posts-from-database)                                                                          |
| `npx prisma migrate reset`                   | Reset, re-migrate, and re-seed                          | [Step 6](https://hpweb.dev/learning/nextjs/seeding-test-data)                                                                                                                                                     |
| `pnpm add next-auth@beta`                    | Install NextAuth.js                                     | [Step 13](https://hpweb.dev/learning/nextjs/authentication-nextauth-setup)                                                                                                                                        |
| `openssl rand -base64 32`                    | Generate a secure AUTH_SECRET                           | [Step 13](https://hpweb.dev/learning/nextjs/authentication-nextauth-setup), [Step 18](https://hpweb.dev/learning/nextjs/deploy-vercel-prisma-postgres)                                                            |
| `npx prisma migrate deploy`                  | Apply pending migrations (production)                   | [Step 6](https://hpweb.dev/learning/nextjs/seeding-test-data), [Step 18](https://hpweb.dev/learning/nextjs/deploy-vercel-prisma-postgres)                                                                         |

## Environment Variables

Copy `.env.example` to `.env` and fill in the values:

```
DATABASE_URL=         # Prisma Postgres direct connection URL
ACCELERATE_URL=       # Prisma Accelerate URL (runtime queries)
AUTH_SECRET=          # NextAuth secret (openssl rand -base64 32)
NEXTAUTH_URL=         # App URL (http://localhost:3000 for dev)
```

## Useful Commands

```bash
npx prisma studio          # Open Prisma Studio (database GUI)
npx prisma migrate dev     # Run pending migrations
npx prisma db seed         # Seed the database
npx prisma generate        # Regenerate Prisma Client
pnpm dev                   # Start dev server with Turbopack
```

## License

MIT
