"use client";

import { deletePost } from "@/app/actions";
import { useState } from "react";

export default function DeleteButton({ postId }: { postId: number }) {
  const [confirming, setConfirming] = useState(false);

  const deletePostWithId = deletePost.bind(null, postId);

  if (confirming) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm text-red-600">Delete this post?</span>
        <form action={deletePostWithId}>
          <button
            type="submit"
            className="px-3 py-1 text-sm text-white bg-red-600 rounded hover:bg-red-700"
          >
            Yes, delete
          </button>
        </form>
        <button
          onClick={() => setConfirming(false)}
          className="px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded hover:bg-gray-200"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="px-3 py-1 text-sm text-red-600 border border-red-300 rounded hover:bg-red-50"
    >
      Delete
    </button>
  );
}
