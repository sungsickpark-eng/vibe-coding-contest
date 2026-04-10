import { RankingTable } from "@/components/ranking-table";
import { SiteHeader } from "@/components/site-header";
import { getRankingEntries } from "@/lib/contest-data";

export default async function WeeklyRankingPage() {
  const entries = await getRankingEntries("weekly", 100);

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <RankingTable
        title="주간 랭킹 TOP 100"
        description="현재 출품작의 추천수를 실시간으로 반영한 순위입니다."
        entries={entries}
      />
    </div>
  );
}
