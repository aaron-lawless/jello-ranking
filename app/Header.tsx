"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname(); // Get the current path to determine active link

  const links = [
    { href: "/", label: "Home" },
    { href: "/posts", label: "Posts" },
    { href: "/posts/new", label: "New Post" },
    { href: "/login", label: "Sign In" },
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
                    ? "bg-blue-500 text-white"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
