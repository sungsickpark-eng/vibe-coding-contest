import Link from "next/link";

import type { ContestEntry } from "@/lib/mock-data";

type RankingTableProps = {
  title: string;
  description: string;
  entries: ContestEntry[];
};

export function RankingTable({ title, description, entries }: RankingTableProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
        <h1 className="font-heading text-3xl font-bold">{title}</h1>
        <p className="mt-2 text-sm text-slate-600">{description}</p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-160 text-left text-sm">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="px-2 py-3">순위</th>
                <th className="px-2 py-3">작품</th>
                <th className="px-2 py-3">카테고리</th>
                <th className="px-2 py-3">추천수</th>
                <th className="px-2 py-3">점수</th>
                <th className="px-2 py-3">상세</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, index) => (
                <tr key={entry.id} className="border-b border-slate-100">
                  <td className="px-2 py-3 font-semibold">{index + 1}</td>
                  <td className="px-2 py-3">
                    <div>
                      <p className="font-medium">{entry.title}</p>
                      <p className="text-xs text-slate-500">by {entry.author}</p>
                    </div>
                  </td>
                  <td className="px-2 py-3">{entry.category}</td>
                  <td className="px-2 py-3">{entry.votes}</td>
                  <td className="px-2 py-3 font-semibold text-blue-700">{entry.score}</td>
                  <td className="px-2 py-3">
                    <Link href={`/entry/${entry.id}`} className="font-medium text-slate-700 hover:underline">
                      보기
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
