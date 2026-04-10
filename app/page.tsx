import Link from "next/link";
import { Flame, Medal, Trophy } from "lucide-react";

import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { getCurrentRoundInfo, getFeaturedContestEntries, getRankingEntries } from "@/lib/contest-data";

export default async function Home() {
  const [round, latestEntries, dailyRanking] = await Promise.all([
    getCurrentRoundInfo(),
    getFeaturedContestEntries(6),
    getRankingEntries("daily", 3),
  ]);

  return (
    <div className="min-h-screen bg-[radial-gradient(1200px_circle_at_10%_10%,#fde68a_0%,transparent_45%),radial-gradient(900px_circle_at_90%_0%,#fbcfe8_0%,transparent_40%),linear-gradient(180deg,#fffbeb_0%,#ffffff_40%,#f1f5f9_100%)]">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8">
        <section className="rounded-3xl border border-black/10 bg-white/80 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <p className="text-sm font-semibold text-amber-700">진행 중 라운드</p>
          <h1 className="mt-2 font-heading text-3xl font-bold">{round.label}</h1>
          <p className="mt-2 text-sm text-slate-600">출품 마감: {round.deadlineText} · {round.dDayText}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button asChild>
              <Link href="/submit">작품 출품하기</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/grand-final">왕중왕전 보기</Link>
            </Button>
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center gap-2">
            <Flame className="size-5 text-rose-500" />
            <h2 className="font-heading text-2xl font-bold">오늘의 TOP 3</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {dailyRanking.map((entry, index) => (
              <Link
                key={entry.id}
                href={entry.url}
                target="_blank"
                className="group block rounded-2xl border border-black/10 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg"
              >
                <p className="text-sm font-semibold text-slate-500">{index + 1}위</p>
                <h3 className="mt-2 text-lg font-semibold">{entry.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{entry.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-sm font-semibold text-rose-600">♥ {entry.votes}</p>
                  <span className="text-xs font-semibold text-blue-700 opacity-70 transition-opacity group-hover:opacity-100">
                    앱 열기
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center gap-2">
            <Medal className="size-5 text-sky-600" />
            <h2 className="font-heading text-2xl font-bold">최신 출품작</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {latestEntries.map((entry) => (
              <article key={entry.id} className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl">
                <img src={entry.thumbnailUrl} alt={`${entry.title} 썸네일`} className="h-44 w-full object-cover" />
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold">{entry.title}</h3>
                      <p className="mt-1 text-xs text-slate-500">by {entry.author}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{entry.category}</span>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm text-slate-600">{entry.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
                    <span className="rounded-full bg-rose-50 px-2.5 py-1 font-medium text-rose-700">♥ {entry.votes}</span>
                    <span className="rounded-full bg-sky-50 px-2.5 py-1 font-medium text-sky-700">댓글 {entry.commentCount ?? 0}</span>
                    {entry.buildHours ? <span className="rounded-full bg-amber-50 px-2.5 py-1 font-medium text-amber-700">{entry.buildHours}시간 제작</span> : null}
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
                    {entry.githubUrl ? (
                      <Link href={entry.githubUrl} target="_blank" className="font-medium text-slate-700 hover:underline">
                        GitHub
                      </Link>
                    ) : <span />}
                    <Link href={`/entry/${entry.id}`} className="font-semibold text-blue-700 hover:underline">
                      상세 보기
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-black/10 bg-slate-900 p-6 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="flex items-center gap-2">
            <Trophy className="size-5 text-amber-300" />
            <h2 className="font-heading text-2xl font-bold">빠른 이동</h2>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <Link href="/ranking/daily" className="rounded-full bg-white/15 px-4 py-2 hover:bg-white/25">일간 랭킹</Link>
            <Link href="/ranking/weekly" className="rounded-full bg-white/15 px-4 py-2 hover:bg-white/25">주간 랭킹</Link>
            <Link href="/ranking/monthly" className="rounded-full bg-white/15 px-4 py-2 hover:bg-white/25">월간 랭킹</Link>
            <Link href="/ranking/annual" className="rounded-full bg-white/15 px-4 py-2 hover:bg-white/25">연간 랭킹</Link>
            <Link href="/hall-of-fame" className="rounded-full bg-white/15 px-4 py-2 hover:bg-white/25">명예의 전당</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
