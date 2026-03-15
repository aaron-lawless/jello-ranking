import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

/**
 * The GET and POST methods in this file are not currently used in the app,
 * Even use() hook in Step21 is using the promise returned from prisma.post.findMany directly,
 */

/**
 * This GET method is no longer used in the app,
 * but it's here for demonstration purposes
 * and can be useful for future API routes
 * that need to fetch posts with pagination.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const take = Number(searchParams.get("take")) || undefined;
  const skip = Number(searchParams.get("skip")) || undefined;

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      include: { author: true },
      orderBy: { createdAt: "desc" },
      ...(take && { take }),
      ...(skip && { skip }),
    }),
    prisma.post.count(),
  ]);

  return NextResponse.json({ posts, total });
}

/**
 * This POST method is no longer used in the app,
 * but it's here for demonstration purposes
 * and can be useful for future API routes
 * that need to create posts via API instead of Server Actions.
 */
export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();

    if (!body.title || !body.content) {
      return NextResponse.json(
        { error: "Title and content are required" },
        { status: 400 },
      );
    }

    const post = await prisma.post.create({
      data: {
        title: body.title,
        content: body.content,
        authorId: body.authorId,
      },
      include: { author: true },
    });

    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create post" },
      { status: 500 },
    );
  }
}
