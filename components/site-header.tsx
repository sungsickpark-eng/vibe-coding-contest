import Link from "next/link";

import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import { logout } from "@/lib/auth-actions";

const navItems = [
  { href: "/entries", label: "전체 출품작" },
  { href: "/ranking/daily", label: "일간" },
  { href: "/ranking/weekly", label: "주간" },
  { href: "/ranking/monthly", label: "월간" },
  { href: "/ranking/annual", label: "연간" },
  { href: "/hall-of-fame", label: "명예의 전당" },
  { href: "/grand-final", label: "왕중왕전" },
];

export async function SiteHeader() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="font-heading text-xl font-bold tracking-tight">
          천하제일바이브코딩대회
        </Link>
        <nav className="flex flex-wrap items-center gap-1 text-sm">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-slate-700 transition-colors hover:bg-slate-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline">
            <Link href="/submit">출품하기</Link>
          </Button>
          {session?.user ? (
            <>
              <Link
                href={`/profile/${session.user.id}`}
                className="rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200"
              >
                {session.user.displayName}
              </Link>
              <Button asChild variant="outline">
                <Link href="/dashboard">대시보드</Link>
              </Button>
              <form action={logout}>
                <Button type="submit">로그아웃</Button>
              </form>
            </>
          ) : (
            <Button asChild>
              <Link href="/login">로그인</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
