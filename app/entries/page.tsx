import Link from "next/link";
import { Medal, Search } from "lucide-react";

import { auth } from "@/auth";
import { EntryVoteButton } from "@/components/entry-vote-button";
import { SiteHeader } from "@/components/site-header";
import { getBrowseEntries } from "@/lib/contest-data";

type PageProps = {
  searchParams?: Promise<{
    name?: string;
    date?: string;
  }>;
};

export default async function EntriesPage({ searchParams }: PageProps) {
  const session = await auth();
  const resolved = searchParams ? await searchParams : undefined;
  const name = resolved?.name?.trim() ?? "";
  const date = resolved?.date?.trim() ?? "";
  const entries = await getBrowseEntries({
    name,
    date,
    viewerUserId: session?.user?.id,
    limit: 300,
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        <section className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <Medal className="size-5 text-sky-600" />
            <h1 className="font-heading text-3xl font-bold">전체 출품작</h1>
          </div>
          <p className="mt-2 text-sm text-slate-600">최신 출품작 카드 스타일로 전체 작품을 확인하고 검색할 수 있습니다.</p>
          <p className="mt-1 text-sm font-medium text-rose-700">카드의 하트를 누르면 투표가 반영됩니다.</p>

          <form className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 md:grid-cols-[1fr_180px_auto_auto]" method="get">
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-slate-600">이름 검색</span>
              <input
                type="text"
                name="name"
                defaultValue={name}
                placeholder="작품명 입력"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-medium text-slate-600">날짜 검색</span>
              <input
                type="date"
                name="date"
                defaultValue={date}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 self-end rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <Search className="size-4" />
              검색
            </button>

            <Link
              href="/entries"
              className="inline-flex items-center justify-center self-end rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              초기화
            </Link>
          </form>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {entries.map((entry) => (
              <article
                key={entry.id}
                className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl"
              >
                <div className="aspect-video w-full overflow-hidden bg-slate-100">
                  <img src={entry.thumbnailUrl} alt={`${entry.title} 썸네일`} className="h-full w-full object-cover object-center" />
                </div>
                <div className="p-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="line-clamp-1 text-sm font-semibold">{entry.title}</h3>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-500">by {entry.author}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">{entry.category}</span>
                  </div>
                  <p className="mt-1.5 line-clamp-1 text-xs text-slate-600">{entry.description}</p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-slate-500">
                    <EntryVoteButton
                      entryId={entry.id}
                      initialVotes={entry.votes}
                      initialHasVoted={entry.hasVoted}
                      canVote={Boolean(session?.user?.id) && session?.user?.role !== "admin" && !entry.isOwnEntry}
                    />
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-700">{entry.createdAtText}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                    {entry.githubUrl ? (
                      <Link href={entry.githubUrl} target="_blank" className="font-medium text-slate-700 hover:underline">
                        GitHub
                      </Link>
                    ) : (
                      <span />
                    )}
                    <Link href={`/entry/${entry.id}`} className="font-semibold text-blue-700 hover:underline">
                      상세 보기
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {entries.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">
              검색 조건에 맞는 출품작이 없습니다.
            </p>
          ) : null}
        </section>
      </main>
    </div>
  );
}
