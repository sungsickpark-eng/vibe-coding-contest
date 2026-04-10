"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { auth } from "@/auth";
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