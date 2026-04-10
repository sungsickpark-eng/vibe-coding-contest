import Link from "next/link";
import { notFound } from "next/navigation";

import { auth } from "@/auth";
import { addCommentToEntry, reportEntry, voteForEntry } from "@/app/entry/actions";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { getContestEntryById, getEntryComments, getEntryReportState, getEntryVoteState } from "@/lib/contest-data";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
  searchParams?: Promise<{
    status?: string;
  }>;
};

function getEntryStatusMessage(status?: string) {
  switch (status) {
    case "voted":
      return "추천이 반영되었습니다.";
    case "unvoted":
      return "추천이 취소되었습니다.";
    case "commented":
      return "댓글이 등록되었습니다.";
    case "reported":
      return "신고가 접수되었습니다. 운영팀이 검토할 예정입니다.";
    case "comment-invalid":
      return "댓글 내용을 다시 확인해주세요.";
    case "report-invalid":
      return "신고 사유를 확인한 뒤 다시 시도해주세요.";
    case "own-entry":
      return "본인 작품에는 추천할 수 없습니다.";
    case "admin-blocked":
      return "운영자 계정은 추천에 참여할 수 없습니다.";
    default:
      return "";
  }
}

export default async function EntryDetailPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const session = await auth();
  const entry = await getContestEntryById(id);

  if (!entry) {
    notFound();
  }

  const voteState = await getEntryVoteState(entry.id, session?.user?.id);
  const reportState = await getEntryReportState(entry.id, session?.user?.id);
  const comments = await getEntryComments(entry.id);
  const isLoggedIn = Boolean(session?.user?.id);
  const isAdmin = session?.user?.role === "admin";
  const isOwnEntry = session?.user?.id === entry.userId;
  const votingDisabled = !isLoggedIn || isOwnEntry || entry.isDemo || isAdmin;
  const reportingDisabled = !isLoggedIn || isOwnEntry || entry.isDemo || reportState.hasReported;
  const voteAction = voteForEntry.bind(null, entry.id);
  const commentAction = addCommentToEntry.bind(null, entry.id);
  const reportAction = reportEntry.bind(null, entry.id);
  const statusMessage = getEntryStatusMessage(resolvedSearchParams?.status);

  let voteLabel = "♥ 추천하기";

  if (!isLoggedIn) {
    voteLabel = "로그인 후 추천";
  } else if (entry.isDemo || !voteState.isPersisted) {
    voteLabel = "데모 작품";
  } else if (isAdmin) {
    voteLabel = "운영자 제한";
  } else if (isOwnEntry) {
    voteLabel = "내 작품";
  } else if (voteState.hasVoted) {
    voteLabel = "추천 취소";
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl px-4 py-8">
        <article className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          {statusMessage ? (
            <div className="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
              {statusMessage}
            </div>
          ) : null}

          <p className="text-sm font-semibold text-slate-500">{entry.category}</p>
          <h1 className="mt-2 font-heading text-3xl font-bold">{entry.title}</h1>
          <p className="mt-2 text-slate-700">{entry.description}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {entry.aiTools.map((tool) => (
              <span key={tool} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                {tool}
              </span>
            ))}
            {entry.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-6 grid gap-3 rounded-2xl border border-slate-200 p-4 text-sm sm:grid-cols-3">
            <p>작성자: {entry.author}</p>
            <p>추천수: ♥ {entry.votes}</p>
            <p>누적점수: {entry.score}</p>
          </div>

          <div className="mt-4 rounded-2xl bg-slate-100 p-4 text-sm text-slate-600">
            {entry.isDemo
              ? "현재 화면은 데모 데이터도 함께 표시합니다. 추천 저장은 실제 DB에 등록된 작품에서만 가능합니다."
              : isAdmin
                ? "운영자 계정은 추천 기능을 사용할 수 없습니다."
              : isOwnEntry
                ? "본인 작품에는 추천할 수 없습니다."
                : voteState.hasVoted
                ? "이미 추천한 작품입니다. 다시 누르면 추천이 취소됩니다."
                : "추천은 계정당 작품별 1회만 반영되며, 다시 누르면 취소할 수 있습니다."}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <form action={voteAction}>
              <Button type="submit" disabled={votingDisabled}>{voteLabel}</Button>
            </form>
            <Button asChild variant="outline" type="button">
              <Link href={entry.url} target="_blank">작품 방문</Link>
            </Button>
          </div>

          <section className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">작품 신고</h2>
                <p className="mt-1 text-sm text-slate-600">운영팀 검토가 필요한 경우 신고 사유를 남겨주세요.</p>
              </div>
              <p className="text-sm text-slate-500">
                {entry.isDemo
                  ? "데모 작품"
                  : reportState.hasReported
                    ? "신고 접수됨"
                    : "미신고"}
              </p>
            </div>

            {entry.isDemo ? (
              <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">
                데모 작품은 신고 저장 대상이 아닙니다.
              </div>
            ) : (
              <form action={reportAction} className="mt-4 grid gap-3 md:grid-cols-[220px_1fr]">
                <select
                  name="reason"
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2"
                  defaultValue=""
                  disabled={reportingDisabled}
                  required
                >
                  <option value="" disabled>신고 사유 선택</option>
                  <option value="접속 불가 URL">접속 불가 URL</option>
                  <option value="스팸/광고">스팸/광고</option>
                  <option value="부적절 콘텐츠">부적절 콘텐츠</option>
                  <option value="기타 운영 이슈">기타 운영 이슈</option>
                </select>
                <textarea
                  name="detail"
                  className="min-h-24 rounded-xl border border-slate-300 bg-white px-3 py-2"
                  placeholder={isLoggedIn ? "필요하면 세부 내용을 적어주세요." : "로그인 후 신고할 수 있습니다."}
                  maxLength={300}
                  disabled={reportingDisabled}
                />
                <div className="md:col-span-2 flex items-center justify-between gap-3">
                  <p className="text-sm text-slate-500">
                    {!isLoggedIn
                      ? "신고는 로그인 후 가능합니다."
                      : isOwnEntry
                        ? "본인 작품은 신고할 수 없습니다."
                        : reportState.hasReported
                          ? "이미 접수된 신고가 있습니다. 운영팀 검토를 기다려주세요."
                          : "중복 신고는 자동으로 무시됩니다."}
                  </p>
                  <Button type="submit" variant="outline" disabled={reportingDisabled}>신고 접수</Button>
                </div>
              </form>
            )}
          </section>

          <section className="mt-10 border-t border-slate-200 pt-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">댓글</h2>
                <p className="mt-1 text-sm text-slate-600">작품에 대한 피드백을 남겨보세요.</p>
              </div>
              <p className="text-sm font-medium text-slate-500">총 {comments.length}개</p>
            </div>

            {entry.isDemo ? (
              <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">
                데모 작품에는 댓글을 저장하지 않습니다. 실제 제출 작품 상세에서 댓글 기능을 사용할 수 있습니다.
              </div>
            ) : (
              <form action={commentAction} className="mt-4 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <textarea
                  name="content"
                  className="min-h-24 w-full rounded-xl border border-slate-300 bg-white px-3 py-2"
                  placeholder={isLoggedIn ? "작품에 대한 의견을 남겨주세요." : "댓글 작성은 로그인 후 가능합니다."}
                  maxLength={300}
                  disabled={!isLoggedIn}
                  required
                />
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm text-slate-500">최대 300자</p>
                  <Button type="submit" disabled={!isLoggedIn}>댓글 등록</Button>
                </div>
              </form>
            )}

            <div className="mt-4 space-y-3">
              {comments.map((comment) => (
                <article key={comment.id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium text-slate-900">{comment.author}</p>
                    <p className="text-xs text-slate-500">{comment.createdAt}</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{comment.content}</p>
                </article>
              ))}
              {comments.length === 0 && (
                <p className="rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">
                  아직 등록된 댓글이 없습니다.
                </p>
              )}
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
