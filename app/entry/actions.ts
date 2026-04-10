"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { auth } from "@/auth";
import { prisma } from "@/lib/db";

const commentSchema = z.object({
  content: z.string().trim().min(1).max(300),
});

const reportSchema = z.object({
  reason: z.string().trim().min(1).max(100),
  detail: z.string().trim().max(300).optional(),
});

export async function voteForEntry(entryId: string) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  if (session.user.role === "admin") {
    redirect(`/entry/${entryId}?status=admin-blocked`);
  }

  const entry = await prisma.entry.findUnique({
    where: { id: entryId },
    select: { id: true, userId: true },
  });

  if (!entry) {
    redirect("/");
  }

  if (entry.userId && entry.userId === session.user.id) {
    redirect(`/entry/${entryId}?status=own-entry`);
  }

  const existingVote = await prisma.vote.findUnique({
    where: {
      userId_entryId: {
        userId: session.user.id,
        entryId,
      },
    },
    select: { id: true },
  });

  if (existingVote) {
    await prisma.vote.delete({
      where: {
        userId_entryId: {
          userId: session.user.id,
          entryId,
        },
      },
    });
  } else {
    await prisma.vote.create({
      data: {
        userId: session.user.id,
        entryId,
      },
    });
  }

  revalidatePath(`/entry/${entryId}`);
  revalidatePath("/");
  revalidatePath("/ranking/daily");
  revalidatePath("/ranking/weekly");
  revalidatePath("/dashboard");

  if (entry.userId) {
    revalidatePath(`/profile/${entry.userId}`);
  }

  redirect(`/entry/${entryId}?status=${existingVote ? "unvoted" : "voted"}`);
}

export async function addCommentToEntry(entryId: string, formData: FormData) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const entry = await prisma.entry.findUnique({
    where: { id: entryId },
    select: { id: true, userId: true },
  });

  if (!entry) {
    redirect("/");
  }

  const parsed = commentSchema.safeParse({
    content: String(formData.get("content") ?? ""),
  });

  if (!parsed.success) {
    redirect(`/entry/${entryId}?status=comment-invalid`);
  }

  await prisma.comment.create({
    data: {
      entryId,
      userId: session.user.id,
      content: parsed.data.content,
    },
  });

  revalidatePath(`/entry/${entryId}`);

  if (entry.userId) {
    revalidatePath(`/profile/${entry.userId}`);
  }

  redirect(`/entry/${entryId}?status=commented`);
}

export async function reportEntry(entryId: string, formData: FormData) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const entry = await prisma.entry.findUnique({
    where: { id: entryId },
    select: { id: true, userId: true },
  });

  if (!entry) {
    redirect("/");
  }

  const parsed = reportSchema.safeParse({
    reason: String(formData.get("reason") ?? ""),
    detail: String(formData.get("detail") ?? "").trim() || undefined,
  });

  if (!parsed.success) {
    redirect(`/entry/${entryId}?status=report-invalid`);
  }

  const existing = await prisma.report.findFirst({
    where: {
      entryId,
      reporterId: session.user.id,
      status: "pending",
    },
    select: { id: true },
    orderBy: { createdAt: "desc" },
  });

  if (existing) {
    revalidatePath(`/entry/${entryId}`);
    revalidatePath("/admin");
    redirect(`/entry/${entryId}?status=reported`);
  }

  await prisma.report.create({
    data: {
      reporterId: session.user.id,
      entryId,
      reason: parsed.data.reason,
      detail: parsed.data.detail ?? null,
    },
  });

  revalidatePath(`/entry/${entryId}`);
  revalidatePath("/admin");

  if (entry.userId) {
    revalidatePath(`/profile/${entry.userId}`);
  }

  redirect(`/entry/${entryId}?status=reported`);
}