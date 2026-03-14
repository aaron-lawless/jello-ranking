"use client";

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
          Superblog
        </Link>
        <div className="flex items-center space-x-4">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-teal-600 text-white"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          {session ? (
            <>
              <Link
                href="/posts/new"
                className={`rounded px-3 py-2 text-sm font-medium transition ${
                  pathname === "/posts/new"
                    ? "bg-teal-600 text-white"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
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
              className={`rounded px-3 py-2 text-sm font-medium transition ${
                pathname === "/login"
                  ? "bg-teal-600 text-white"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              Sign In
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
