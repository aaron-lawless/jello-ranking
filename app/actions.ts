"use server";

import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createJello(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Sign in required");

  const name = String(formData.get("name") || "").trim();
  const date = String(formData.get("date") || "");
  const descriptionValue = String(formData.get("description") || "").trim();
  const description = descriptionValue || null;
  const jelloMakerValue = String(formData.get("jello_maker") || "").trim();
  const jello_maker = jelloMakerValue || null;
  const photo = formData.get("photo");

  if (!name || !date || !(photo instanceof File)) {
    throw new Error("Name, date and photo are required");
  }
  if (photo.size === 0 || photo.size > 2 * 1024 * 1024) throw new Error("Photo must be between 1 byte and 2 MB");
  if (!["image/jpeg", "image/png", "image/webp"].includes(photo.type)) {
    throw new Error("Photo must be JPEG, PNG or WebP");
  }

  const jello = await prisma.jello.create({
    data: {
      name,
      date: new Date(`${date}T00:00:00Z`),
      description,
      jello_maker,
      photo: Buffer.from(await photo.arrayBuffer()),
      photoType: photo.type,
      uploadedBy: session.user.id,
    },
  });

  revalidatePath("/");
  redirect(`/jello/${jello.id}`);
}

export async function submitRanking(jelloId: string, score: number, comment = "") {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Sign in required");
  if (!Number.isFinite(score) || score < 1 || score > 5) throw new Error("Score must be from 1 to 5");
  const cleanComment = comment.trim() || null;

  await prisma.ranking.upsert({
    where: { userId_jelloId: { userId: session.user.id, jelloId } },
    update: { score, comment: cleanComment },
    create: { userId: session.user.id, jelloId, score, comment: cleanComment },
  });

  revalidatePath("/");
  revalidatePath(`/jello/${jelloId}`);
}
