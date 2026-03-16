export function NextjsImports() {
  return (
    <div className="mb-12">
      <h2 className="mb-4 text-2xl font-bold text-gray-900">
        Next.js Imports Used in This App
      </h2>
      <p className="mb-4 text-sm text-gray-600">
        Every import from Next.js packages actually used across the codebase.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-600 border border-gray-200 rounded">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-2 font-semibold text-gray-700">Import</th>
              <th className="px-3 py-2 font-semibold text-gray-700">From</th>
              <th className="px-3 py-2 font-semibold text-gray-700">Used in</th>
            </tr>
          </thead>
          <tbody>
            {imports.map((item, i) => (
              <tr key={i} className="border-t border-gray-100">
                <td className="px-3 py-2 font-mono text-xs">{item.name}</td>
                <td className="px-3 py-2 font-mono text-xs text-teal-700">
                  {item.from}
                </td>
                <td className="px-3 py-2 text-xs text-gray-500">
                  {item.files.join(", ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const imports = [
  {
    name: "NextConfig",
    from: "next",
    files: ["next.config.ts"],
  },
  {
    name: "Metadata",
    from: "next",
    files: [
      "layout.tsx",
      "posts/page.tsx",
      "posts/[id]/page.tsx",
      "posts/[id]/edit/page.tsx",
      "posts/new/page.tsx",
    ],
  },
  {
    name: "Geist",
    from: "next/font/google",
    files: ["layout.tsx"],
  },
  {
    name: "Geist_Mono",
    from: "next/font/google",
    files: ["layout.tsx"],
  },
  {
    name: "Link",
    from: "next/link",
    files: [
      "page.tsx",
      "Header.tsx",
      "not-found.tsx",
      "login/page.tsx",
      "register/page.tsx",
      "posts/PostList.tsx",
      "posts/[id]/page.tsx",
    ],
  },
  {
    name: "notFound",
    from: "next/navigation",
    files: ["posts/[id]/page.tsx", "posts/[id]/edit/page.tsx"],
  },
  {
    name: "redirect",
    from: "next/navigation",
    files: ["actions.ts", "posts/[id]/edit/page.tsx", "posts/new/page.tsx"],
  },
  {
    name: "useRouter",
    from: "next/navigation",
    files: ["login/page.tsx", "register/page.tsx", "posts/SearchBar.tsx"],
  },
  {
    name: "usePathname",
    from: "next/navigation",
    files: ["Header.tsx"],
  },
  {
    name: "useSearchParams",
    from: "next/navigation",
    files: ["posts/SearchBar.tsx"],
  },
  {
    name: "NextResponse",
    from: "next/server",
    files: ["api/auth/register/route.ts", "api/posts/route.ts"],
  },
  {
    name: "NextAuth",
    from: "next-auth",
    files: ["auth.ts", "proxy.ts"],
  },
  {
    name: "NextAuthConfig",
    from: "next-auth",
    files: ["auth.config.ts"],
  },
  {
    name: "Credentials",
    from: "next-auth/providers/credentials",
    files: ["auth.ts"],
  },
  {
    name: "signIn",
    from: "next-auth/react",
    files: ["login/page.tsx", "register/page.tsx"],
  },
  {
    name: "signOut",
    from: "next-auth/react",
    files: ["Header.tsx"],
  },
  {
    name: "useSession",
    from: "next-auth/react",
    files: ["Header.tsx"],
  },
  {
    name: "SessionProvider",
    from: "next-auth/react",
    files: ["providers.tsx"],
  },
];
