export function NextjsFeatures() {
  return (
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
  );
}
