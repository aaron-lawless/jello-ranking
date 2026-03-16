export function Stats({
  postCount,
  userCount,
}: {
  postCount: number;
  userCount: number;
}) {
  return (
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
  );
}
