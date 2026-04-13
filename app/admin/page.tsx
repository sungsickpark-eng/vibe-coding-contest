import { auth } from "@/auth";
import { moderateReport, registerWeeklyPrizes } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { getAdminDashboardStats, getPendingReports, getWeeklyPrizes } from "@/lib/contest-data";

type PageProps = {
  searchParams?: Promise<{
    status?: string;
  }>;
};

function getStatusMessage(status?: string) {
  switch (status) {
    case "resolve":
      return "신고를 처리 완료로 변경했습니다.";
    case "dismiss":
      return "신고를 기각 처리했습니다.";
    case "hide":
      return "작품을 비공개 처리하고 신고를 종료했습니다.";
    case "missing":
      return "처리 대상 신고를 찾지 못했습니다.";
    case "prize-saved":
      return "이번주 상품이 저장되었습니다.";
    case "prize-invalid":
      return "상품 제목/설명을 모두 입력해주세요.";
    default:
      return "";
  }
}

export default async function AdminPage({ searchParams }: PageProps) {
  const session = await auth();
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const [pendingReports, adminStats, weeklyPrizes] = await Promise.all([
    getPendingReports(),
    getAdminDashboardStats(),
    getWeeklyPrizes(),
  ]);
  const statusMessage = getStatusMessage(resolvedSearchParams?.status);

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        <section className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <h1 className="font-heading text-3xl font-bold">어드민 패널</h1>
          <p className="mt-2 text-sm text-slate-600">신고 큐와 운영 상태를 확인합니다.</p>

          {statusMessage ? (
            <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
              {statusMessage}
            </div>
          ) : null}

          <div className="mt-4 rounded-2xl bg-slate-100 p-4 text-sm text-slate-700">
            현재 관리자 세션: <span className="font-semibold">{session?.user?.displayName ?? "알 수 없음"}</span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-100 p-4">
              <p className="text-xs text-slate-500">검수 대기 신고</p>
              <p className="mt-2 text-2xl font-bold">{adminStats.pendingReports}</p>
            </div>
            <div className="rounded-2xl bg-slate-100 p-4">
              <p className="text-xs text-slate-500">오늘 비공개 처리</p>
              <p className="mt-2 text-2xl font-bold">{adminStats.hiddenToday}</p>
            </div>
            <div className="rounded-2xl bg-slate-100 p-4">
              <p className="text-xs text-slate-500">활성 사용자</p>
              <p className="mt-2 text-2xl font-bold">{adminStats.activeUsers.toLocaleString("ko-KR")}</p>
            </div>
          </div>

          <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
            <h2 className="text-lg font-semibold text-amber-900">이번주 상품 등록</h2>
            <p className="mt-1 text-sm text-amber-900/80">메인 페이지에 노출될 1~3위 상품 정보를 등록합니다.</p>

            <form action={registerWeeklyPrizes} className="mt-4 grid gap-4">
              {weeklyPrizes.map((prize) => (
                <div key={prize.rank} className="grid gap-2 rounded-xl border border-amber-200 bg-white p-3">
                  <p className="text-sm font-semibold text-slate-800">{prize.rank}위 상품</p>
                  <input
                    name={`rank${prize.rank}Title`}
                    defaultValue={prize.title}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    placeholder={`${prize.rank}위 상품 제목`}
                    required
                  />
                  <textarea
                    name={`rank${prize.rank}Description`}
                    defaultValue={prize.description}
                    className="min-h-20 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    placeholder={`${prize.rank}위 상품 설명`}
                    maxLength={300}
                    required
                  />
                </div>
              ))}
              <div>
                <Button type="submit">상품 저장</Button>
              </div>
            </form>
          </section>

          <div className="mt-6 space-y-3">
            {pendingReports.map((report) => (
              <article key={report.id} className="rounded-2xl border border-slate-200 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium">{report.entryTitle}</p>
                    <p className="mt-1 text-xs text-slate-500">신고자: {report.reporter}</p>
                  </div>
                  <p className="text-xs text-slate-500">{report.createdAt}</p>
                </div>
                <p className="mt-1 text-sm text-slate-600">사유: {report.reason}</p>
                {report.detail ? <p className="mt-2 text-sm text-slate-500">상세: {report.detail}</p> : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  <form action={moderateReport.bind(null, report.id, "resolve")}>
                    <Button type="submit" size="sm">처리 완료</Button>
                  </form>
                  <form action={moderateReport.bind(null, report.id, "dismiss")}>
                    <Button type="submit" size="sm" variant="outline">기각</Button>
                  </form>
                  <form action={moderateReport.bind(null, report.id, "hide")}>
                    <Button type="submit" size="sm" variant="destructive">작품 비공개</Button>
                  </form>
                </div>
              </article>
            ))}
            {pendingReports.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">
                현재 접수된 신고가 없습니다.
              </p>
            ) : null}
          </div>
        </section>
      </main>
    </div>
  );
}
