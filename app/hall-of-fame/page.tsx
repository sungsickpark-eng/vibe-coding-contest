import Link from "next/link";

import { SiteHeader } from "@/components/site-header";
import { hallOfFame } from "@/lib/mock-data";

export default function HallOfFamePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        <section className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <h1 className="font-heading text-3xl font-bold">명예의 전당</h1>
          <p className="mt-2 text-sm text-slate-600">역대 주간 우승작과 연간 우승작을 보관합니다.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {hallOfFame.map((winner) => (
              <article key={winner.year} className="rounded-2xl border border-slate-200 bg-linear-to-br from-amber-50 to-white p-4">
                <p className="text-sm font-semibold text-amber-700">{winner.year} 챔피언</p>
                <h2 className="mt-2 text-xl font-bold">{winner.title}</h2>
                <p className="mt-1 text-sm text-slate-600">우승자: {winner.champion}</p>
                <p className="mt-3 text-sm font-semibold text-slate-900">연간 점수 {winner.score}</p>
              </article>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/grand-final" className="text-sm font-semibold text-blue-700 hover:underline">
              왕중왕전 페이지로 이동
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
