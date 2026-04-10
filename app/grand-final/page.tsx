import { SiteHeader } from "@/components/site-header";

const bracket = ["32강", "16강", "8강", "4강", "결승"];

export default function GrandFinalPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-4 py-10">
        <section className="rounded-3xl border border-white/15 bg-white/5 p-6">
          <p className="text-sm font-semibold text-amber-300">연말 스페셜</p>
          <h1 className="mt-2 font-heading text-4xl font-bold">왕중왕전 2026</h1>
          <p className="mt-3 text-sm text-slate-200">
            연간 TOP 32 작품이 토너먼트로 우승작을 가립니다. 기간 외에는 예고 페이지가 노출됩니다.
          </p>
          <div className="mt-8 grid gap-3 md:grid-cols-5">
            {bracket.map((stage) => (
              <div key={stage} className="rounded-2xl border border-white/20 bg-black/20 p-4 text-center">
                <p className="text-sm text-slate-300">스테이지</p>
                <p className="mt-1 text-lg font-bold">{stage}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
