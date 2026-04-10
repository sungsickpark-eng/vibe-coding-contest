"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { auth } from "@/auth";
import { ensureActiveRound } from "@/lib/contest-data";
import { prisma } from "@/lib/db";

const entrySchema = z.object({
  title: z.string().trim().min(1).max(60),
  description: z.string().trim().min(1).max(500),
  url: z.string().trim().url(),
  thumbnailUrl: z.string().trim().url().optional().or(z.literal("")),
  category: z.string().trim().min(1),
  aiTools: z.array(z.string().trim()).min(1).max(10),
  tags: z.array(z.string().trim().min(1).max(20)).max(5),
  githubUrl: z.string().trim().url().optional().or(z.literal("")),
  buildHours: z.number().int().positive().max(10000).optional(),
});

export async function submitEntry(formData: FormData) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  if (session.user.role === "admin") {
    redirect("/submit?status=admin-blocked");
  }

  const rawTags = String(formData.get("tags") ?? "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  const selectedAiTools = formData.getAll("aiTools").map(String).map((tool) => tool.trim()).filter(Boolean);
  const customAiTools = String(formData.get("aiToolsCustom") ?? "")
    .split(",")
    .map((tool) => tool.trim())
    .filter(Boolean);
  const mergedAiTools = Array.from(new Set([...selectedAiTools, ...customAiTools]));

  const rawBuildHours = String(formData.get("buildHours") ?? "").trim();

  const parsed = entrySchema.parse({
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    url: String(formData.get("url") ?? ""),
    thumbnailUrl: String(formData.get("thumbnailUrl") ?? ""),
    category: String(formData.get("category") ?? ""),
    aiTools: mergedAiTools,
    tags: rawTags,
    githubUrl: String(formData.get("githubUrl") ?? ""),
    buildHours: rawBuildHours ? Number(rawBuildHours) : undefined,
  });

  const entryId = String(formData.get("entryId") ?? "").trim();

  if (entryId) {
    const editableEntry = await prisma.entry.findFirst({
      where: {
        id: entryId,
        userId: session.user.id,
      },
      select: { id: true },
    });

    if (!editableEntry) {
      redirect("/dashboard?status=edit-not-found");
    }

    await prisma.entry.update({
      where: { id: entryId },
      data: {
        title: parsed.title,
        description: parsed.description,
        url: parsed.url,
        thumbnailUrl: parsed.thumbnailUrl || "https://placehold.co/1200x630/png?text=Vibe+Coding",
        category: parsed.category,
        aiTools: parsed.aiTools,
        tags: parsed.tags,
        githubUrl: parsed.githubUrl || null,
        buildHours: parsed.buildHours ?? null,
      },
    });

    revalidatePath("/");
    revalidatePath("/dashboard");
    revalidatePath(`/entry/${entryId}`);
    revalidatePath("/ranking/daily");
    revalidatePath("/ranking/weekly");

    redirect("/dashboard?status=updated");
  }

  const round = await ensureActiveRound();

  await prisma.entry.create({
    data: {
      userId: session.user.id,
      roundId: round.id,
      title: parsed.title,
      description: parsed.description,
      url: parsed.url,
      thumbnailUrl: parsed.thumbnailUrl || "https://placehold.co/1200x630/png?text=Vibe+Coding",
      category: parsed.category,
      aiTools: parsed.aiTools,
      tags: parsed.tags,
      githubUrl: parsed.githubUrl || null,
      buildHours: parsed.buildHours ?? null,
    },
  });

  revalidatePath("/");
  revalidatePath("/dashboard");
  revalidatePath("/ranking/daily");
  revalidatePath("/ranking/weekly");

  redirect("/dashboard?status=submitted");
}