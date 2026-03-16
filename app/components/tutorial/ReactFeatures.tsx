export function ReactFeatures() {
  return (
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
  );
}
