import { auth } from "@/auth";
import { SiteHeader } from "@/components/site-header";
import { getEntriesByUserId } from "@/lib/contest-data";

type PageProps = {
  params: Promise<{
    userId: string;
  }>;
};

export default async function ProfilePage({ params }: PageProps) {
  const { userId } = await params;
  const session = await auth();
  const entries = await getEntriesByUserId(userId);
  const isOwnProfile = session?.user?.id === userId;

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl px-4 py-8">
        <section className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <h1 className="font-heading text-3xl font-bold">프로필</h1>
          <p className="mt-2 text-sm text-slate-600">유저 출품 이력과 점수를 확인할 수 있습니다.</p>

          <div className="mt-4 rounded-2xl bg-slate-950 p-4 text-white">
            <p className="text-lg font-semibold">
              {isOwnProfile ? `${session?.user?.displayName ?? "내 계정"}님의 프로필` : "공개 프로필"}
            </p>
            <p className="mt-1 text-sm text-slate-300">
              {isOwnProfile ? session?.user?.email ?? "이메일 정보 없음" : `userId: ${userId}`}
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-100 p-4">
              <p className="text-xs text-slate-500">총 출품</p>
              <p className="mt-2 text-2xl font-bold">{entries.length}개</p>
            </div>
            <div className="rounded-2xl bg-slate-100 p-4">
              <p className="text-xs text-slate-500">총 추천수</p>
              <p className="mt-2 text-2xl font-bold">{entries.reduce((sum, entry) => sum + entry.votes, 0)}</p>
            </div>
            <div className="rounded-2xl bg-slate-100 p-4">
              <p className="text-xs text-slate-500">총 점수</p>
              <p className="mt-2 text-2xl font-bold">{entries.reduce((sum, entry) => sum + entry.score, 0)}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-3">
            {entries.map((entry) => (
              <article key={entry.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="grid gap-4 p-4 md:grid-cols-[200px_1fr] md:items-start">
                  <div className="flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl bg-slate-100 md:h-32">
                    <img src={entry.thumbnailUrl} alt={`${entry.title} 썸네일`} className="h-full w-full object-contain" />
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-semibold">{entry.title}</h2>
                        <p className="mt-1 text-sm text-slate-600">{entry.category}</p>
                      </div>
                      <a href={`/entry/${entry.id}`} className="text-sm font-semibold text-blue-700 hover:underline">
                        상세 보기
                      </a>
                    </div>

                    <p className="line-clamp-2 text-sm text-slate-600">{entry.description}</p>

                    <div className="flex flex-wrap gap-2 text-sm">
                      <span className="rounded-full bg-rose-50 px-3 py-1 font-medium text-rose-700">♥ {entry.votes}</span>
                      <span className="rounded-full bg-sky-50 px-3 py-1 font-medium text-sky-700">댓글 {entry.commentCount ?? 0}</span>
                      <span className="rounded-full bg-indigo-50 px-3 py-1 font-medium text-indigo-700">점수 {entry.score}</span>
                      {entry.buildHours ? <span className="rounded-full bg-amber-50 px-3 py-1 font-medium text-amber-700">{entry.buildHours}시간</span> : null}
                      {entry.isDemo ? <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-600">데모 데이터</span> : null}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                      <a href={entry.url} target="_blank" className="font-medium text-slate-700 hover:underline">
                        작품 링크
                      </a>
                      {entry.githubUrl ? (
                        <a href={entry.githubUrl} target="_blank" className="font-medium text-slate-700 hover:underline">
                          GitHub
                        </a>
                      ) : null}
                    </div>

                    <div className="flex flex-wrap gap-2">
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
                  </div>
                </div>
              </article>
            ))}
            {entries.length === 0 && <p className="text-sm text-slate-500">아직 출품작이 없습니다.</p>}
          </div>
        </section>
      </main>
    </div>
  );
}
