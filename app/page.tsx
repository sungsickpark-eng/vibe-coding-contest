import Image from "next/image";
import Link from "next/link";
import { Award, Flame, Gift, Medal, Trophy } from "lucide-react";
import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { EntryVoteButton } from "@/components/entry-vote-button";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { getCurrentRoundInfo, getFeaturedContestEntries, getRankingEntries, getVotedEntryIds, getWeeklyPrizes } from "@/lib/contest-data";

type PageProps = {
  searchParams?: Promise<{
    guest?: string;
  }>;
};

export default async function Home({ searchParams }: PageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const allowGuestView = resolvedSearchParams?.guest === "1";

  const [session, round, latestEntries, dailyRanking, lastWeekTop3, weeklyPrizes] = await Promise.all([
    auth(),
    getCurrentRoundInfo(),
    getFeaturedContestEntries(6),
    getRankingEntries("daily", 3),
    getRankingEntries("weekly", 3),
    getWeeklyPrizes(),
  ]);

  if (!session?.user && !allowGuestView) {
    redirect("/landing");
  }

  const votedEntryIds = await getVotedEntryIds(
    session?.user?.id,
    latestEntries.filter((entry) => !entry.isDemo).map((entry) => entry.id)
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(1200px_circle_at_10%_10%,#fde68a_0%,transparent_45%),radial-gradient(900px_circle_at_90%_0%,#fbcfe8_0%,transparent_40%),linear-gradient(180deg,#fffbeb_0%,#ffffff_40%,#f1f5f9_100%)]">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8">
        <section className="rounded-3xl border border-black/10 bg-white/80 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="grid items-center gap-6 md:grid-cols-[1fr_220px] lg:grid-cols-[1fr_320px_260px]">
            <div className="order-1">
              <p className="text-sm font-semibold text-amber-700">진행 중 라운드</p>
              <h1 className="mt-2 font-heading text-3xl font-bold">{round.label}</h1>
              <p className="mt-2 text-sm text-slate-600">출품 마감: {round.deadlineText} · {round.dDayText}</p>
              <p className="mt-3 inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                1위~3위는 상품이 있습니다.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild>
                  <Link href="/submit">작품 출품하기</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/grand-final">왕중왕전 보기</Link>
                </Button>
              </div>
            </div>

            <div className="order-3 rounded-2xl border border-slate-200 bg-white/80 p-4 lg:order-2">
              <p className="text-xs font-bold tracking-[0.1em] text-slate-500">저번주 TOP 3</p>
              <div className="mt-3 space-y-2">
                {lastWeekTop3.map((entry, index) => (
                  <Link
                    key={entry.id}
                    href={`/entry/${entry.id}`}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-500">{index + 1}위</p>
                      <p className="line-clamp-1 text-sm font-semibold text-slate-800">{entry.title}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-rose-50 px-2 py-0.5 text-xs font-semibold text-rose-700">♥ {entry.votes}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="order-2 mx-auto hidden w-full max-w-[260px] md:block lg:order-3">
              <Image
                src="/trophy-hero.svg"
                alt="트로피 장식 이미지"
                width={260}
                height={260}
                className="h-auto w-full"
                priority
              />
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-amber-200/70 bg-amber-50/70 p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <Gift className="size-5 text-amber-700" />
            <h2 className="font-heading text-2xl font-bold text-amber-900">이번주 상품 안내</h2>
          </div>
          <p className="mt-2 text-sm text-amber-900/80">이번 주 라운드 TOP 3에게는 순위별 리워드가 제공됩니다.</p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {weeklyPrizes.map((prize) => (
              <div
                key={prize.rank}
                className={`rounded-2xl bg-white/80 p-4 ${
                  prize.rank === 1
                    ? "border border-amber-300/70"
                    : prize.rank === 2
                      ? "border border-slate-300/70"
                      : "border border-orange-300/70"
                }`}
              >
                <p
                  className={`text-xs font-bold tracking-[0.08em] ${
                    prize.rank === 1
                      ? "text-amber-700"
                      : prize.rank === 2
                        ? "text-slate-700"
                        : "text-orange-700"
                  }`}
                >
                  {prize.rank}위
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">{prize.title}</p>
                <p className="mt-1 text-xs text-slate-600">{prize.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center gap-2">
            <Flame className="size-5 text-rose-500" />
            <h2 className="font-heading text-2xl font-bold">오늘의 TOP 3</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {dailyRanking.map((entry, index) => (
              (() => {
                const rankBadge =
                  index === 0
                    ? {
                        label: "GOLD",
                        icon: Trophy,
                        className: "bg-amber-100 text-amber-800 border-amber-300",
                      }
                    : index === 1
                      ? {
                          label: "SILVER",
                          icon: Medal,
                          className: "bg-slate-100 text-slate-700 border-slate-300",
                        }
                      : {
                          label: "BRONZE",
                          icon: Award,
                          className: "bg-orange-100 text-orange-800 border-orange-300",
                        };

                const BadgeIcon = rankBadge.icon;

                return (
              <Link
                key={entry.id}
                href={entry.url}
                target="_blank"
                className="group flex h-[280px] flex-col rounded-2xl border border-black/10 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-500">{index + 1}위</p>
                  <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] ${rankBadge.className}`}>
                    <BadgeIcon className="size-3.5" />
                    {rankBadge.label}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold">{entry.title}</h3>
                <p className="mt-1 line-clamp-5 text-sm text-slate-600">{entry.description}</p>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <p className="text-sm font-semibold text-rose-600">♥ {entry.votes}</p>
                  <span className="text-xs font-semibold text-blue-700 opacity-70 transition-opacity group-hover:opacity-100">
                    앱 열기
                  </span>
                </div>
              </Link>
                );
              })()
            ))}
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center gap-2">
            <Medal className="size-5 text-sky-600" />
            <h2 className="font-heading text-2xl font-bold">최신 출품작</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {latestEntries.map((entry) => (
              <article key={entry.id} className="overflow-hidden rounded-xl border border-black/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl">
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
                  <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] text-slate-500">
                    <EntryVoteButton
                      entryId={entry.id}
                      initialVotes={entry.votes}
                      initialHasVoted={votedEntryIds.includes(entry.id)}
                      canVote={Boolean(session?.user?.id) && session?.user?.role !== "admin" && !entry.isDemo && entry.userId !== session?.user?.id}
                    />
                    <span className="inline-flex items-center justify-center rounded-full bg-sky-50 px-2 py-0.5 leading-none font-medium text-sky-700">댓글 {entry.commentCount ?? 0}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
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
