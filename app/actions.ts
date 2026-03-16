"use server";

import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { createPostSchema, updatePostSchema } from "@/lib/validations";
import { redirect } from "next/navigation";

export async function createPost(formData: FormData) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be signed in to create a post");
  }

  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  if (!title || !content) {
    throw new Error("Title and content are required");
  }

  // Find the user by email to get their ID
  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    throw new Error("User not found");
  }

  const post = await prisma.post.create({
    data: {
      title,
      content,
      authorId: user.id,
    },
  });

  redirect(`/posts/${post.id}`);
}

export async function deletePost(postId: number) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be signed in to delete a post");
  }

  // Find the post and verify ownership
  const post = await prisma.post.findUnique({
    where: { id: postId },
    include: { author: true },
  });

  if (!post) {
    throw new Error("Post not found");
  }

  if (post.author?.email !== session.user.email) {
    throw new Error("You can only delete your own posts");
  }

  await prisma.post.delete({
    where: { id: postId },
  });

  redirect("/posts");
}

export async function updatePost(postId: number, formData: FormData) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be signed in to edit a post");
  }

  const post = await prisma.post.findUnique({
    where: { id: postId },
    include: { author: true },
  });

  if (!post) {
    throw new Error("Post not found");
  }

  if (post.author?.email !== session.user.email) {
    throw new Error("You can only edit your own posts");
  }

  const result = updatePostSchema.safeParse({
    title: formData.get("title"),
    content: formData.get("content"),
  });

  if (!result.success) {
    const firstError = Object.values(
      result.error.flatten().fieldErrors,
    )[0]?.[0];
    throw new Error(firstError || "Invalid input");
  }

  const { title, content } = result.data;

  await prisma.post.update({
    where: { id: postId },
    data: { title, content },
  });

  redirect(`/posts/${postId}`);
}

export async function createPostWithState(
  prevState: { error?: string; fieldErrors?: Record<string, string[]> } | null,
  formData: FormData,
) {
  const session = await auth();

  if (!session?.user?.email) {
    return { error: "You must be signed in to create a post" };
  }

  const result = createPostSchema.safeParse({
    title: formData.get("title"),
    content: formData.get("content"),
  });

  if (!result.success) {
    return {
      fieldErrors: result.error.flatten().fieldErrors as Record<
        string,
        string[]
      >,
    };
  }

  const { title, content } = result.data;

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    return { error: "User not found" };
  }

  let post;
  try {
    post = await prisma.post.create({
      data: { title, content, authorId: user.id },
    });
  } catch {
    return { error: "Failed to create post. Please try again." };
  }

  redirect(`/posts/${post.id}`);
}
