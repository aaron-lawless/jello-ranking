import prisma from "@/lib/prisma";
import { registerSchema } from "@/lib/validations";
import bcrypt from "bcryptjs";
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
  try {
    const body = await request.json();

    const result = registerSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    const { email, password, name } = result.data;

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "A user with this email already exists" },
        { status: 409 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        name: name || null,
        password: hashedPassword,
      },
    });

    return NextResponse.json(
      { id: user.id, email: user.email, name: user.name },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 },
    );
  }
}
