import Link from "next/link";

import { auth } from "@/auth";
import { SiteHeader } from "@/components/site-header";
import { getEntriesByUserId } from "@/lib/contest-data";

type PageProps = {
  searchParams?: Promise<{
    status?: string;
  }>;
};

function getDashboardStatusMessage(status?: string) {
  switch (status) {
    case "submitted":
      return "출품이 정상적으로 등록되었습니다.";
    case "updated":
      return "작품 수정이 저장되었습니다.";
    case "edit-not-found":
      return "수정할 작품을 찾지 못했습니다.";
    default:
      return "";
  }
}

export default async function DashboardPage({ searchParams }: PageProps) {
  const session = await auth();
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const myEntries = session?.user?.id ? await getEntriesByUserId(session.user.id) : [];
  const statusMessage = getDashboardStatusMessage(resolvedSearchParams?.status);

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        <section className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <h1 className="font-heading text-3xl font-bold">내 대시보드</h1>
          <p className="mt-2 text-sm text-slate-600">
            {session?.user?.displayName ?? "참가자"}님의 작품 관리와 통계를 확인하세요.
          </p>

          {statusMessage ? (
            <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
              {statusMessage}
            </div>
          ) : null}

          <div className="mt-4 rounded-2xl bg-slate-950 p-4 text-white">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-300">현재 세션</p>
            <p className="mt-2 text-lg font-semibold">{session?.user?.email ?? "이메일 정보 없음"}</p>
            <p className="mt-1 text-sm text-slate-300">권한: {session?.user?.role ?? "user"}</p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-100 p-4">
              <p className="text-xs text-slate-500">출품작 수</p>
              <p className="mt-2 text-2xl font-bold">{myEntries.length}</p>
            </div>
            <div className="rounded-2xl bg-slate-100 p-4">
              <p className="text-xs text-slate-500">이번 주 추천수</p>
              <p className="mt-2 text-2xl font-bold">{myEntries.reduce((sum, entry) => sum + entry.votes, 0)}</p>
            </div>
            <div className="rounded-2xl bg-slate-100 p-4">
              <p className="text-xs text-slate-500">이번 주 점수</p>
              <p className="mt-2 text-2xl font-bold">{myEntries.reduce((sum, entry) => sum + entry.score, 0)}</p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {myEntries.map((entry) => (
              <article key={entry.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="grid gap-4 p-4 md:grid-cols-[180px_1fr] md:items-start">
                  <div className="flex h-32 w-full items-center justify-center overflow-hidden rounded-2xl bg-slate-100 md:h-28">
                    <img src={entry.thumbnailUrl} alt={`${entry.title} 썸네일`} className="h-full w-full object-contain" />
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-semibold">{entry.title}</h2>
                        <p className="text-sm text-slate-600">{entry.category}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Link href={`/submit?edit=${entry.id}`} className="font-semibold text-emerald-700 hover:underline">
                          수정
                        </Link>
                        <Link href={`/entry/${entry.id}`} className="font-semibold text-blue-700 hover:underline">
                          상세
                        </Link>
                      </div>
                    </div>

                    <p className="line-clamp-2 text-sm text-slate-600">{entry.description}</p>

                    <div className="flex flex-wrap gap-2 text-sm">
                      <span className="rounded-full bg-rose-50 px-3 py-1 font-medium text-rose-700">♥ {entry.votes}</span>
                      <span className="rounded-full bg-sky-50 px-3 py-1 font-medium text-sky-700">댓글 {entry.commentCount ?? 0}</span>
                      <span className="rounded-full bg-indigo-50 px-3 py-1 font-medium text-indigo-700">점수 {entry.score}</span>
                      {entry.buildHours ? <span className="rounded-full bg-amber-50 px-3 py-1 font-medium text-amber-700">{entry.buildHours}시간</span> : null}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                      <Link href={entry.url} target="_blank" className="font-medium text-slate-700 hover:underline">
                        작품 링크
                      </Link>
                      {entry.githubUrl ? (
                        <Link href={entry.githubUrl} target="_blank" className="font-medium text-slate-700 hover:underline">
                          GitHub
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            ))}
            {myEntries.length === 0 && (
              <p className="text-sm text-slate-500">아직 등록된 출품작이 없습니다. 첫 작품을 출품해보세요.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
