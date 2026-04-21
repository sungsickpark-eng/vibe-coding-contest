import Link from "next/link";
import { getCurrentRoundInfo, getFeaturedContestEntries, getRankingEntries } from "@/lib/contest-data";

import "./landing.css";

export const dynamic = "force-dynamic";

export default async function LandingPage() {
  const [roundInfo, topProjects, submissions] = await Promise.all([
    getCurrentRoundInfo(),
    getRankingEntries("daily", 3),
    getFeaturedContestEntries(4),
  ]);

  return (
    <div className="landing-vibe min-h-screen">
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/45 backdrop-blur-xl">
        <div className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-6 md:px-8">
          <Link href="/" className="landing-headline text-2xl font-black italic tracking-tight text-[#ecb2ff]">
            천하제일바이브코딩
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            <Link href="/ranking/daily" className="landing-label text-xs font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-white">Daily</Link>
            <Link href="/ranking/weekly" className="landing-label text-xs font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-white">Weekly</Link>
            <Link href="/hall-of-fame" className="landing-label text-xs font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-white">Hall of Fame</Link>
            <Link href="/submit" className="landing-label text-xs font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-white">Submit</Link>
          </div>
          <Link href="/login" className="landing-label rounded-xl bg-gradient-to-r from-[#ecb2ff] to-[#8800b9] px-5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#320047]">
            Login
          </Link>
        </div>
      </nav>

      <main className="pt-20">
        <section className="relative flex min-h-[760px] items-center justify-center overflow-hidden px-6 md:px-8">
          <div className="absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ecb2ff]/10 blur-[120px]" />
            <div className="absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-[#7df4ff]/10 blur-[120px]" />
          </div>
          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <div className="landing-label mb-7 inline-flex items-center gap-2 rounded-full border border-[#ecb2ff]/30 bg-[#ecb2ff]/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#ecb2ff]">
              <span className="h-2 w-2 rounded-full bg-[#ecb2ff]" />
              {roundInfo.weekNumber}주차 {roundInfo.dayNumber}일차 진행 중 · {roundInfo.dDayText}
            </div>
            <h1 className="landing-headline text-5xl font-black italic leading-none tracking-tight md:text-8xl">
              천하제일
              <br />
              <span className="landing-vibe-text">바이브코딩</span>대회
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-base text-slate-400 md:text-xl">
              AI와 함께 감(vibe)으로 만드는 코딩 축제. <br />논리보다 감각, 코드보다 결과물로 증명하세요.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/submit" className="landing-label w-full rounded-xl bg-gradient-to-br from-[#ecb2ff] to-[#8800b9] px-8 py-4 text-center text-sm font-extrabold uppercase tracking-[0.08em] text-[#320047] shadow-[0_16px_34px_rgba(136,0,185,0.35)] sm:w-auto">
                지금 출품하기
              </Link>
              <Link href="/?guest=1" className="landing-label w-full rounded-xl border border-white/20 bg-white/5 px-8 py-4 text-center text-sm font-bold uppercase tracking-[0.08em] text-white sm:w-auto">
                시작하기
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1440px] px-6 py-20 md:px-8">
          <h2 className="landing-headline text-4xl font-bold italic md:text-5xl">오늘의 TOP 3</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {topProjects.map((project, index) => (
              <article key={project.id} className="landing-glass overflow-hidden rounded-3xl border border-white/10 p-4">
                <Link href={`/entry/${project.id}`}>
                  <div className="flex h-56 w-full items-center justify-center overflow-hidden rounded-2xl bg-black/20">
                    <img src={project.thumbnailUrl} alt={project.title} className="h-full w-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                  <p className="landing-label mt-4 text-xs font-bold uppercase tracking-[0.14em] text-slate-400">#{index + 1}</p>
                  <h3 className="landing-headline mt-1 text-2xl font-bold">{project.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">By {project.author}</p>
                  <p className="mt-4 text-sm font-bold text-[#ecb2ff]">♥ {project.votes.toLocaleString("ko-KR")}</p>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1440px] rounded-[2.5rem] bg-[#1f1f25]/65 px-6 py-20 md:px-8">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="landing-headline text-3xl font-bold italic md:text-4xl">실시간 최신 출품작</h2>
            <Link href="/ranking/daily" className="landing-label text-xs font-bold uppercase tracking-[0.12em] text-[#ecb2ff] hover:text-white">View All</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {submissions.map((submission, index) => (
              <article key={submission.id} className={`${index === 0 ? "lg:col-span-2 lg:row-span-2" : ""} overflow-hidden rounded-3xl border border-white/10 bg-[#2a292f]`}>
                <Link href={`/entry/${submission.id}`}>
                  <div className={`${index === 0 ? "h-[380px]" : "h-48"} flex w-full items-center justify-center overflow-hidden bg-black/20`}>
                    <img src={submission.thumbnailUrl} alt={submission.title} className="h-full w-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-4">
                    <div className="mb-3 flex flex-wrap gap-2">
                      {(submission.aiTools.length > 0 ? submission.aiTools : submission.tags).slice(0, 3).map((tag) => (
                        <span key={`${submission.id}-${tag}`} className="landing-label rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white">{tag}</span>
                      ))}
                    </div>
                    <h3 className="landing-headline text-xl font-bold">{submission.title}</h3>
                    <p className="mt-2 text-sm text-[#ecb2ff]">♥ {submission.votes.toLocaleString("ko-KR")}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-20 border-t border-white/10 px-6 py-10 md:px-8">
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-5 md:flex-row">
            <p className="landing-headline text-lg font-bold italic text-[#8800b9]">천하제일바이브코딩</p>
            <div className="landing-label flex flex-wrap items-center gap-5 text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
              <Link href="/hall-of-fame" className="hover:text-[#7df4ff]">Hall</Link>
              <Link href="/ranking/annual" className="hover:text-[#7df4ff]">Annual</Link>
              <Link href="/grand-final" className="hover:text-[#7df4ff]">Grand Final</Link>
              <Link href="/login" className="hover:text-[#7df4ff]">Login</Link>
            </div>
            <p className="landing-label text-[10px] uppercase tracking-[0.08em] text-slate-500">© 2026 The Neon Pulse</p>
          </div>
        </footer>
      </main>
    </div>
  );
}