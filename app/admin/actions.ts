"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { ensureActiveRound } from "@/lib/contest-data";
import { prisma } from "@/lib/db";

type ModerationAction = "resolve" | "dismiss" | "hide";

export async function moderateReport(reportId: string, action: ModerationAction) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  if (session.user.role !== "admin") {
    redirect("/");
  }

  const report = await prisma.report.findUnique({
    where: { id: reportId },
    include: {
      entry: {
        select: {
          id: true,
          userId: true,
        },
      },
    },
  });

  if (!report) {
    redirect("/admin?status=missing");
  }

  if (action === "hide") {
    await prisma.$transaction([
      prisma.entry.update({
        where: { id: report.entryId },
        data: { isHidden: true },
      }),
      prisma.report.update({
        where: { id: reportId },
        data: { status: "resolved" },
      }),
    ]);
  } else {
    await prisma.report.update({
      where: { id: reportId },
      data: { status: action === "dismiss" ? "dismissed" : "resolved" },
    });
  }

  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath("/ranking/daily");
  revalidatePath("/ranking/weekly");
  revalidatePath(`/entry/${report.entryId}`);

  if (report.entry.userId) {
    revalidatePath(`/profile/${report.entry.userId}`);
    revalidatePath("/dashboard");
  }

  redirect(`/admin?status=${action}`);
}

export async function registerWeeklyPrizes(formData: FormData) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  if (session.user.role !== "admin") {
    redirect("/");
  }

  const rank1Title = String(formData.get("rank1Title") ?? "").trim();
  const rank1Description = String(formData.get("rank1Description") ?? "").trim();
  const rank2Title = String(formData.get("rank2Title") ?? "").trim();
  const rank2Description = String(formData.get("rank2Description") ?? "").trim();
  const rank3Title = String(formData.get("rank3Title") ?? "").trim();
  const rank3Description = String(formData.get("rank3Description") ?? "").trim();

  const hasEmpty = [
    rank1Title,
    rank1Description,
    rank2Title,
    rank2Description,
    rank3Title,
    rank3Description,
  ].some((value) => value.length === 0);

  if (hasEmpty) {
    redirect("/admin?status=prize-invalid");
  }

  const activeRound = await ensureActiveRound();

  await prisma.$transaction([
    prisma.prize.upsert({
      where: {
        roundId_rank: {
          roundId: activeRound.id,
          rank: 1,
        },
      },
      create: {
        roundId: activeRound.id,
        rank: 1,
        title: rank1Title,
        description: rank1Description,
        createdById: session.user.id,
      },
      update: {
        title: rank1Title,
        description: rank1Description,
        createdById: session.user.id,
      },
    }),
    prisma.prize.upsert({
      where: {
        roundId_rank: {
          roundId: activeRound.id,
          rank: 2,
        },
      },
      create: {
        roundId: activeRound.id,
        rank: 2,
        title: rank2Title,
        description: rank2Description,
        createdById: session.user.id,
      },
      update: {
        title: rank2Title,
        description: rank2Description,
        createdById: session.user.id,
      },
    }),
    prisma.prize.upsert({
      where: {
        roundId_rank: {
          roundId: activeRound.id,
          rank: 3,
        },
      },
      create: {
        roundId: activeRound.id,
        rank: 3,
        title: rank3Title,
        description: rank3Description,
        createdById: session.user.id,
      },
      update: {
        title: rank3Title,
        description: rank3Description,
        createdById: session.user.id,
      },
    }),
  ]);

  revalidatePath("/");
  revalidatePath("/admin");

  redirect("/admin?status=prize-saved");
}