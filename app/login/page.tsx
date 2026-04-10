import { ArrowRight, Sparkles } from "lucide-react";
import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";

import { loginWithGoogle, loginWithKakao } from "./actions";

export default async function LoginPage() {
  const session = await auth();

  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(1200px_circle_at_0%_0%,#fed7aa_0%,transparent_45%),radial-gradient(900px_circle_at_100%_0%,#a5f3fc_0%,transparent_40%),linear-gradient(180deg,#fff7ed_0%,#ffffff_55%,#f8fafc_100%)]">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row">
        <section className="flex-1 rounded-3xl border border-black/10 bg-white/85 p-8 shadow-sm">
          <p className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
            <Sparkles className="size-3.5" /> OAuth 로그인
          </p>
          <h1 className="mt-4 font-heading text-4xl font-bold">바로 참가하기</h1>
          <p className="mt-3 text-sm text-slate-600">
            구글 또는 카카오 계정으로 로그인하면 추천, 출품, 대시보드 기능을 사용할 수 있습니다.
          </p>

          <div className="mt-8 grid gap-3">
            <form action={loginWithGoogle}>
              <Button type="submit" size="lg" className="w-full justify-between bg-white text-slate-900 border border-slate-300 hover:bg-slate-100">
                <span>Google로 로그인</span>
                <ArrowRight className="size-4" />
              </Button>
            </form>
            <form action={loginWithKakao}>
              <Button type="submit" size="lg" className="w-full justify-between bg-yellow-300 text-slate-900 hover:bg-yellow-400">
                <span>Kakao로 로그인</span>
                <ArrowRight className="size-4" />
              </Button>
            </form>
          </div>
        </section>

        <aside className="w-full rounded-3xl border border-black/10 bg-slate-900 p-8 text-white md:w-90">
          <h2 className="font-heading text-2xl font-bold">로그인 후 가능 기능</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            <li>작품 출품 및 수정</li>
            <li>작품 추천(하트) 및 취소</li>
            <li>내 작품 통계 확인</li>
            <li>프로필/활동 이력 관리</li>
          </ul>
        </aside>
      </main>
    </div>
  );
}
