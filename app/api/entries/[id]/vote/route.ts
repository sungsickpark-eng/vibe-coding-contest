import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/db";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_req: Request, context: RouteContext) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "로그인이 필요합니다." }, { status: 401 });
  }

  const { id: entryId } = await context.params;

  try {
    const entry = await prisma.entry.findUnique({
      where: { id: entryId },
      select: { id: true, userId: true },
    });

    if (!entry) {
      return NextResponse.json({ error: "작품을 찾을 수 없습니다." }, { status: 404 });
    }

    const vote = await prisma.vote.findUnique({
      where: {
        userId_entryId: {
          userId: session.user.id,
          entryId,
        },
      },
      select: { id: true },
    });

    return NextResponse.json({
      entryId,
      hasVoted: Boolean(vote),
      isOwnEntry: entry.userId === session.user.id,
      isAdmin: session.user.role === "admin",
    });
  } catch {
    return NextResponse.json({ error: "추천 상태를 불러오지 못했습니다." }, { status: 500 });
  }
}

export async function POST(_req: Request, context: RouteContext) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "로그인이 필요합니다." }, { status: 401 });
  }

  if (session.user.role === "admin") {
    return NextResponse.json({ error: "운영자 계정은 추천할 수 없습니다." }, { status: 403 });
  }

  const { id: entryId } = await context.params;

  try {
    const entry = await prisma.entry.findUnique({
      where: { id: entryId },
      select: { id: true, userId: true },
    });

    if (!entry) {
      return NextResponse.json({ error: "작품을 찾을 수 없습니다." }, { status: 404 });
    }

    if (entry.userId && entry.userId === session.user.id) {
      return NextResponse.json({ error: "본인 작품에는 추천할 수 없습니다." }, { status: 400 });
    }

    const existingVote = await prisma.vote.findUnique({
      where: {
        userId_entryId: {
          userId: session.user.id,
          entryId,
        },
      },
      select: { id: true },
    });

    let action: "voted" | "unvoted" = "voted";

    if (existingVote) {
      await prisma.vote.delete({
        where: {
          userId_entryId: {
            userId: session.user.id,
            entryId,
          },
        },
      });
      action = "unvoted";
    } else {
      await prisma.vote.create({
        data: {
          userId: session.user.id,
          entryId,
        },
      });
    }

    const voteCount = await prisma.vote.count({ where: { entryId } });

    return NextResponse.json({
      ok: true,
      entryId,
      action,
      hasVoted: action === "voted",
      voteCount,
    });
  } catch {
    return NextResponse.json({ error: "추천 처리 중 오류가 발생했습니다." }, { status: 500 });
  }
}
