"use client";

import { createPostWithState } from "@/app/actions";
import { useActionState } from "react";
import SubmitButton from "./SubmitButton";

export default function CreatePostForm() {
  const [state, formAction] = useActionState(createPostWithState, null);

  return (
    <form action={formAction} className="p-6 bg-white rounded-lg shadow-md">
      <div className="space-y-4">
        {state?.error && (
          <div className="p-3 text-sm text-red-700 border border-red-200 rounded bg-red-50">
            {state.error}
          </div>
        )}

        <div>
          <label
            htmlFor="title"
            className="block mb-1 text-sm font-medium text-gray-700"
          >
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
            placeholder="Your post title"
          />
          {state?.fieldErrors?.title && (
            <p className="mt-1 text-sm text-red-600">
              {state.fieldErrors.title[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="content"
            className="block mb-1 text-sm font-medium text-gray-700"
          >
            Content
          </label>
          <textarea
            id="content"
            name="content"
            required
            rows={8}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
            placeholder="Write your post content..."
          />
          {state?.fieldErrors?.content && (
            <p className="mt-1 text-sm text-red-600">
              {state.fieldErrors.content[0]}
            </p>
          )}
        </div>

        <SubmitButton />
      </div>
    </form>
  );
}
