export default function PostDetailLoading() {
  return (
    <>
      <div className="w-32 h-4 mb-6 bg-gray-200 rounded animate-pulse" />

      <div className="p-8 bg-white rounded-lg shadow-md">
        <div className="w-2/3 h-8 mb-2 bg-gray-200 rounded animate-pulse" />
        <div className="w-1/4 h-4 mb-6 bg-gray-100 rounded animate-pulse" />

        <div className="space-y-3">
          <div className="w-full h-4 bg-gray-100 rounded animate-pulse" />
          <div className="w-full h-4 bg-gray-100 rounded animate-pulse" />
          <div className="w-5/6 h-4 bg-gray-100 rounded animate-pulse" />
          <div className="w-full h-4 bg-gray-100 rounded animate-pulse" />
          <div className="w-3/4 h-4 bg-gray-100 rounded animate-pulse" />
        </div>
      </div>
    </>
  );
}
