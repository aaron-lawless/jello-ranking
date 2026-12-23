import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const jello = await prisma.jello.findUnique({
    where: { id },
    select: { photo: true, photoType: true },
  });

  if (!jello) return new NextResponse(null, { status: 404 });

  return new NextResponse(jello.photo, {
    headers: {
      "Content-Type": jello.photoType,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
