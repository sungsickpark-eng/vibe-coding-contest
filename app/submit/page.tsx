import { auth } from "@/auth";
import { SiteHeader } from "@/components/site-header";
import { getCurrentRoundInfo } from "@/lib/contest-data";
import { prisma } from "@/lib/db";

import { SubmitForm } from "./submit-form";

type PageProps = {
  searchParams?: Promise<{
    status?: string;
    edit?: string;
  }>;
};

function getSubmitStatusMessage(status?: string) {
  switch (status) {
    case "admin-blocked":
      return "운영자 계정은 출품에 참여할 수 없습니다.";
    case "edit-not-found":
      return "수정할 작품을 찾을 수 없습니다.";
    default:
      return "";
  }
}

export default async function SubmitPage({ searchParams }: PageProps) {
  const session = await auth();
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const round = await getCurrentRoundInfo();
  const isAdmin = session?.user?.role === "admin";
  const statusMessage = getSubmitStatusMessage(resolvedSearchParams?.status);
  const editId = resolvedSearchParams?.edit?.trim();

  const editableEntry =
    session?.user?.id && editId
      ? await prisma.entry.findFirst({
          where: {
            id: editId,
            userId: session.user.id,
            isHidden: false,
          },
          select: {
            id: true,
            title: true,
            description: true,
            url: true,
            thumbnailUrl: true,
            category: true,
            aiTools: true,
            tags: true,
            githubUrl: true,
            buildHours: true,
          },
        })
      : null;

  const isEditMode = Boolean(editableEntry);

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 py-8">
        <section className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <h1 className="font-heading text-3xl font-bold">{isEditMode ? "작품 수정" : "작품 등록"}</h1>
          <p className="mt-2 text-sm text-slate-600">회차당 최대 3개까지 출품 가능합니다. 현재 회차: {round.label}</p>

          {statusMessage ? (
            <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700">
              {statusMessage}
            </div>
          ) : null}

          <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">
            현재 출품자: <span className="font-semibold">{session?.user?.displayName ?? "알 수 없음"}</span>
          </div>

          <SubmitForm
            isAdmin={isAdmin}
            editableEntry={
              editableEntry
                ? {
                    id: editableEntry.id,
                    title: editableEntry.title,
                    description: editableEntry.description ?? "",
                    url: editableEntry.url,
                    thumbnailUrl: editableEntry.thumbnailUrl,
                    category: editableEntry.category,
                    aiTools: editableEntry.aiTools,
                    tags: editableEntry.tags,
                    githubUrl: editableEntry.githubUrl ?? "",
                    buildHours: editableEntry.buildHours ?? undefined,
                  }
                : null
            }
          />
        </section>
      </main>
    </div>
  );
}
