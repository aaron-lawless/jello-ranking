"use client";

import clsx from "clsx";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const links = [
    { href: "/", label: "Home" },
    { href: "/posts", label: "Posts" },
  ];

  return (
    <header className="bg-white shadow-sm">
      <nav className="flex items-center justify-between w-full max-w-4xl px-6 py-4 mx-auto">
        <Link href="/" className="text-xl font-bold text-gray-900">
          NextJs-FullStack-App-Blog-APP
        </Link>
        <div className="flex items-center space-x-4">
          <a
            href="https://github.com/HPWebdeveloper/Fullstack-Nextjs-React-Prisma-Postgres"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 transition hover:text-gray-900"
            aria-label="GitHub repository"
          >
            <svg
              className="h-5 w-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                clipRule="evenodd"
              />
            </svg>
          </a>
          <a
            href="https://hpweb.dev/learning/nextjs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 transition hover:text-gray-900"
            aria-label="Tutorial series"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
              />
            </svg>
          </a>
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "rounded px-3 py-2 text-sm font-medium transition",
                  {
                    "bg-teal-600 text-white": isActive,
                    "text-gray-600 hover:bg-gray-100 hover:text-gray-900":
                      !isActive,
                  }
                )}
              >
                {link.label}
              </Link>
            );
          })}

          {session ? (
            <>
              <Link
                href="/posts/new"
                className={clsx(
                  "rounded px-3 py-2 text-sm font-medium transition",
                  {
                    "bg-teal-600 text-white": pathname === "/posts/new",
                    "text-gray-600 hover:bg-gray-100 hover:text-gray-900":
                      pathname !== "/posts/new",
                  }
                )}
              >
                New Post
              </Link>
              <span className="text-sm text-gray-500">
                {session.user?.name || session.user?.email}
              </span>
              <button
                onClick={() => signOut()}
                className="px-3 py-2 text-sm font-medium text-gray-600 transition rounded hover:bg-gray-100 hover:text-gray-900"
              >
                Sign Out
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className={clsx(
                "rounded px-3 py-2 text-sm font-medium transition",
                {
                  "bg-teal-600 text-white": pathname === "/login",
                  "text-gray-600 hover:bg-gray-100 hover:text-gray-900":
                    pathname !== "/login",
                }
              )}
            >
              Sign In
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
