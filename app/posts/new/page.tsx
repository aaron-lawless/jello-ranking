import { auth } from "@/auth";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import CreatePostForm from "./CreatePostForm";

export const metadata: Metadata = {
  title: "Create New Post",
  description: "Write and publish a new blog post",
};

export default async function NewPostPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <>
      <h2 className="mb-4 text-3xl font-bold text-gray-900">Create New Post</h2>
      <p className="mb-8 text-gray-600">Signed in as {session.user?.email}</p>

      <CreatePostForm />
    </>
  );
}
