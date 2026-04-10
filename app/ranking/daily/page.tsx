import { RankingTable } from "@/components/ranking-table";
import { SiteHeader } from "@/components/site-header";
import { getRankingEntries } from "@/lib/contest-data";

export default async function DailyRankingPage() {
  const entries = await getRankingEntries("daily", 100);

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <RankingTable
        title="일간 랭킹 TOP 100"
        description="오늘 자정 이후 누적 추천수 기준으로 실시간 반영됩니다."
        entries={entries}
      />
    </div>
  );
}
