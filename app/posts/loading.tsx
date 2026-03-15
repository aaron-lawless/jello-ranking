export default function PostsLoading() {
  return (
    <>
      <div className="w-40 mb-4 bg-gray-200 rounded h-9 animate-pulse" />

      <div className="w-48 h-5 mb-8 bg-gray-100 rounded animate-pulse" />

      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="p-6 bg-white rounded-lg shadow-md">
            <div className="w-3/4 h-6 mb-2 bg-gray-200 rounded animate-pulse" />
            <div className="w-1/3 h-4 mb-3 bg-gray-100 rounded animate-pulse" />
            <div className="space-y-2">
              <div className="w-full h-4 bg-gray-100 rounded animate-pulse" />
              <div className="w-5/6 h-4 bg-gray-100 rounded animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
