import { prisma } from "@/lib/db";
import {
  featuredEntries,
  findEntriesByUserId,
  findEntryById,
  rankingByPeriod,
  type ContestEntry,
} from "@/lib/mock-data";

type RankingPeriod = "daily" | "weekly" | "monthly" | "annual";

type RoundInfo = {
  id?: number;
  label: string;
  deadlineText: string;
  dDayText: string;
  weekNumber: number;
  dayNumber: number;
};

type EntryVoteState = {
  hasVoted: boolean;
  isPersisted: boolean;
};

type EntryReportState = {
  hasReported: boolean;
  isPersisted: boolean;
};

export type EntryComment = {
  id: string;
  content: string;
  author: string;
  createdAt: string;
};

export type PendingReportItem = {
  id: string;
  reason: string;
  detail: string | null;
  entryId: string;
  entryUserId: string | null;
  entryTitle: string;
  reporter: string;
  createdAt: string;
};

export type AdminDashboardStats = {
  pendingReports: number;
  hiddenToday: number;
  activeUsers: number;
};

export type BrowseEntryItem = ContestEntry & {
  createdAtText: string;
  createdAtDate: string;
  hasVoted: boolean;
  isOwnEntry: boolean;
};

export type WeeklyPrizeItem = {
  rank: number;
  title: string;
  description: string;
};

type DbEntry = {
  id: string;
  userId: string | null;
  title: string;
  description: string | null;
  url: string;
  thumbnailUrl: string;
  category: string;
  aiTools: string[];
  tags: string[];
  githubUrl: string | null;
  buildHours: number | null;
  createdAt: Date;
  user?: {
    displayName: string;
  } | null;
  _count?: {
    votes: number;
    comments: number;
  };
};

function formatRoundLabel(year: number, month: number, weekOfMonth: number) {
  return `${year}년 ${month}월 ${weekOfMonth}회차`;
}

function formatDeadline(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const weekday = ["일", "월", "화", "수", "목", "금", "토"][date.getDay()];
  return `${date.getFullYear()}.${month}.${day} (${weekday}) 23:59`;
}

function formatDday(date: Date) {
  const now = Date.now();
  const diff = date.getTime() - now;
  const days = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  return `D-${days}`;
}

/**
 * 주차를 계산하는 표준 함수 (월요일 시작 기준)
 */
function getWeekOfMonth(date: Date) {
  const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
  const dayOfWeek = firstDay.getDay() || 7; // 월:1, ..., 일:7
  return Math.ceil((date.getDate() + dayOfWeek - 1) / 7);
}

function mapDbEntry(entry: DbEntry, score?: number): ContestEntry {
  return {
    id: entry.id,
    userId: entry.userId ?? "guest",
    title: entry.title,
    description: entry.description ?? "설명이 아직 등록되지 않았습니다.",
    url: entry.url,
    thumbnailUrl: entry.thumbnailUrl,
    category: entry.category,
    tags: entry.tags,
    aiTools: entry.aiTools,
    githubUrl: entry.githubUrl,
    buildHours: entry.buildHours,
    votes: entry._count?.votes ?? 0,
    commentCount: entry._count?.comments ?? 0,
    score: score ?? entry._count?.votes ?? 0,
    author: entry.user?.displayName ?? "익명 참가자",
    isDemo: false,
  };
}

function mapMockEntry(entry: ContestEntry): ContestEntry {
  return {
    ...entry,
    isDemo: true,
  };
}

export async function getCurrentRoundInfo(): Promise<RoundInfo> {
  const now = new Date();
  // 1. 현재 요일 계산 (월요일=1, ..., 일요일=7)
  const dayNumber = now.getDay() === 0 ? 7 : now.getDay();
  // 2. 이번 달의 몇 번째 주인지 계산
  const weekNumber = getWeekOfMonth(now);

  try {
    const round = await prisma.round.findFirst({
      where: { status: "active" },
      orderBy: { startsAt: "desc" },
    });

    if (round) {
      // 만약 종료일이 이미 지났다면, 이번 주 일요일로 가상 설정하여 D-Day 표시 유지
      const endsAt = round.endsAt < now ? new Date(now.getTime() + (7 - dayNumber) * 24 * 60 * 60 * 1000) : round.endsAt;

      return {
        id: round.id,
        label: formatRoundLabel(now.getFullYear(), now.getMonth() + 1, weekNumber),
        deadlineText: formatDeadline(endsAt),
        dDayText: formatDday(endsAt),
        weekNumber: weekNumber,
        dayNumber: dayNumber,
      };
    }
  } catch {
    // Fallback if DB fails
  }

  const nextSunday = new Date(now);
  nextSunday.setDate(now.getDate() + (7 - dayNumber));
  nextSunday.setHours(23, 59, 59, 999);

  return {
    label: `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${weekNumber}회차`,
    deadlineText: formatDeadline(nextSunday),
    dDayText: formatDday(nextSunday),
    weekNumber: weekNumber,
    dayNumber: dayNumber,
  };
}

export async function getFeaturedContestEntries(limit = 6): Promise<ContestEntry[]> {
  try {
    const activeRound = await prisma.round.findFirst({ where: { status: "active" } });
    const entries = await prisma.entry.findMany({
      where: {
        isHidden: false,
        ...(activeRound ? { roundId: activeRound.id } : {}),
      },
      include: {
        user: { select: { displayName: true } },
        _count: { select: { votes: true, comments: true } },
      },
      orderBy: { createdAt: "desc" },
      take: limit,
    });

    if (entries.length > 0) {
      return entries.map((entry: DbEntry) => mapDbEntry(entry));
    }
  } catch {
    // Use fallback data below.
  }

  return featuredEntries.slice(0, limit).map(mapMockEntry);
}

export async function getBrowseEntries({
  name,
  date,
  viewerUserId,
  limit = 200,
}: {
  name?: string;
  date?: string;
  viewerUserId?: string;
  limit?: number;
} = {}): Promise<BrowseEntryItem[]> {
  const normalizedName = name?.trim() ?? "";
  const normalizedDate = date?.trim() ?? "";

  try {
    const where: {
      isHidden: boolean;
      title?: { contains: string; mode: "insensitive" };
      createdAt?: { gte: Date; lt: Date };
    } = {
      isHidden: false,
    };

    if (normalizedName) {
      where.title = {
        contains: normalizedName,
        mode: "insensitive",
      };
    }

    if (normalizedDate) {
      const start = new Date(`${normalizedDate}T00:00:00`);

      if (!Number.isNaN(start.getTime())) {
        const end = new Date(start);
        end.setDate(end.getDate() + 1);
        where.createdAt = {
          gte: start,
          lt: end,
        };
      }
    }

    const entries = await prisma.entry.findMany({
      where,
      include: {
        user: { select: { displayName: true } },
        _count: { select: { votes: true, comments: true } },
        ...(viewerUserId
          ? {
              votes: {
                where: { userId: viewerUserId },
                select: { id: true },
                take: 1,
              },
            }
          : {}),
      },
      orderBy: { createdAt: "desc" },
      take: limit,
    });

    if (entries.length > 0) {
      return entries.map((entry: DbEntry) => ({
        ...mapDbEntry(entry),
        createdAtText: entry.createdAt.toLocaleDateString("ko-KR"),
        createdAtDate: entry.createdAt.toISOString().slice(0, 10),
        hasVoted: viewerUserId ? Boolean((entry as DbEntry & { votes?: { id: string }[] }).votes?.length) : false,
        isOwnEntry: viewerUserId ? entry.userId === viewerUserId : false,
      }));
    }
  } catch {
    // Fallback to mock entries below.
  }

  const now = Date.now();
  const fallback = featuredEntries.map((entry, index) => {
    const createdAt = new Date(now - index * 24 * 60 * 60 * 1000);
    return {
      ...mapMockEntry(entry),
      createdAtText: createdAt.toLocaleDateString("ko-KR"),
      createdAtDate: createdAt.toISOString().slice(0, 10),
      hasVoted: false,
      isOwnEntry: false,
    };
  });

  return fallback
    .filter((entry) => {
      const matchesName = normalizedName ? entry.title.toLowerCase().includes(normalizedName.toLowerCase()) : true;
      const matchesDate = normalizedDate ? entry.createdAtDate === normalizedDate : true;
      return matchesName && matchesDate;
    })
    .slice(0, limit);
}

export async function getRankingEntries(period: RankingPeriod, limit = 100): Promise<ContestEntry[]> {
  const getRealtimeEntries = async () => {
    const activeRound = await prisma.round.findFirst({ where: { status: "active" } });
    const entries = await prisma.entry.findMany({
      where: {
        isHidden: false,
        ...(activeRound ? { roundId: activeRound.id } : {}),
      },
      include: {
        user: { select: { displayName: true } },
        _count: { select: { votes: true, comments: true } },
      },
    });

    return entries
      .map((entry: DbEntry) => mapDbEntry(entry))
      .sort((left, right) => right.votes - left.votes || right.score - left.score)
      .slice(0, limit);
  };

  if (period === "daily") {
    try {
      const entries = await getRealtimeEntries();
      if (entries.length > 0) {
        return entries;
      }
    } catch {
      // Use fallback data below.
    }

    return rankingByPeriod.daily.slice(0, limit).map(mapMockEntry);
  }

  try {
    const entries = await getRealtimeEntries();
    if (entries.length > 0) {
      return entries;
    }
  } catch {
    // Use fallback data below.
  }

  return rankingByPeriod[period].slice(0, limit).map(mapMockEntry);
}

export async function getContestEntryById(id: string): Promise<ContestEntry | null> {
  const mockEntry = findEntryById(id);

  if (mockEntry) {
    return mapMockEntry(mockEntry);
  }

  try {
    const entry = await prisma.entry.findUnique({
      where: { id },
      include: {
        user: { select: { displayName: true } },
        _count: { select: { votes: true, comments: true } },
      },
    });

    if (entry && !entry.isHidden) {
      return mapDbEntry(entry);
    }
  } catch {
    // Use fallback data below.
  }

  const fallbackEntry = findEntryById(id);

  return fallbackEntry ? mapMockEntry(fallbackEntry) : null;
}

export async function getEntriesByUserId(userId: string): Promise<ContestEntry[]> {
  try {
    const entries = await prisma.entry.findMany({
      where: { userId, isHidden: false },
      include: {
        user: { select: { displayName: true } },
        _count: { select: { votes: true, comments: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    if (entries.length > 0) {
      return entries.map((entry: DbEntry) => mapDbEntry(entry));
    }
  } catch {
    // Use fallback data below.
  }

  return findEntriesByUserId(userId).map(mapMockEntry);
}

export async function getEntryVoteState(entryId: string, userId?: string): Promise<EntryVoteState> {
  if (!userId) {
    return {
      hasVoted: false,
      isPersisted: false,
    };
  }

  try {
    const entry = await prisma.entry.findUnique({
      where: { id: entryId },
      select: { id: true },
    });

    if (!entry) {
      return {
        hasVoted: false,
        isPersisted: false,
      };
    }

    const vote = await prisma.vote.findUnique({
      where: {
        userId_entryId: {
          userId,
          entryId,
        },
      },
      select: { id: true },
    });

    return {
      hasVoted: Boolean(vote),
      isPersisted: true,
    };
  } catch {
    return {
      hasVoted: false,
      isPersisted: false,
    };
  }
}

export async function getVotedEntryIds(userId: string | undefined, entryIds: string[]): Promise<string[]> {
  if (!userId || entryIds.length === 0) {
    return [];
  }

  try {
    const votes = await prisma.vote.findMany({
      where: {
        userId,
        entryId: {
          in: entryIds,
        },
      },
      select: {
        entryId: true,
      },
    });

    return votes.map((vote) => vote.entryId);
  } catch {
    return [];
  }
}

export async function getEntryReportState(entryId: string, userId?: string): Promise<EntryReportState> {
  if (!userId) {
    return {
      hasReported: false,
      isPersisted: false,
    };
  }

  try {
    const entry = await prisma.entry.findUnique({
      where: { id: entryId },
      select: { id: true },
    });

    if (!entry) {
      return {
        hasReported: false,
        isPersisted: false,
      };
    }

    const report = await prisma.report.findFirst({
      where: {
        entryId,
        reporterId: userId,
        status: "pending",
      },
      select: { id: true },
      orderBy: { createdAt: "desc" },
    });

    return {
      hasReported: Boolean(report),
      isPersisted: true,
    };
  } catch {
    return {
      hasReported: false,
      isPersisted: false,
    };
  }
}

export async function getEntryComments(entryId: string): Promise<EntryComment[]> {
  try {
    const comments = await prisma.comment.findMany({
      where: {
        entryId,
        isDeleted: false,
      },
      include: {
        user: {
          select: {
            displayName: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    return comments.map((comment) => ({
      id: comment.id,
      content: comment.content,
      author: comment.user?.displayName ?? "익명 참가자",
      createdAt: comment.createdAt.toLocaleString("ko-KR"),
    }));
  } catch {
    return [];
  }
}

export async function getPendingReports(): Promise<PendingReportItem[]> {
  try {
    const reports = await prisma.report.findMany({
      where: { status: "pending" },
      include: {
        entry: {
          select: {
            id: true,
            title: true,
            userId: true,
          },
        },
        reporter: {
          select: {
            displayName: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    return reports.map((report) => ({
      id: report.id,
      reason: report.reason,
      detail: report.detail,
      entryId: report.entryId,
      entryUserId: report.entry.userId,
      entryTitle: report.entry.title,
      reporter: report.reporter?.displayName ?? "익명 신고자",
      createdAt: report.createdAt.toLocaleString("ko-KR"),
    }));
  } catch {
    return [];
  }
}

export async function getAdminDashboardStats(): Promise<AdminDashboardStats> {
  try {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const [pendingReports, hiddenToday, activeUsers] = await Promise.all([
      prisma.report.count({ where: { status: "pending" } }),
      prisma.entry.count({
        where: {
          isHidden: true,
          createdAt: { gte: startOfToday },
        },
      }),
      prisma.user.count({ where: { isBanned: false } }),
    ]);

    return {
      pendingReports,
      hiddenToday,
      activeUsers,
    };
  } catch {
    return {
      pendingReports: 0,
      hiddenToday: 0,
      activeUsers: 0,
    };
  }
}

export async function ensureActiveRound() {
  const existing = await prisma.round.findFirst({
    where: { status: "active" },
    orderBy: { startsAt: "desc" },
  });

  if (existing) {
    return existing;
  }

  const latest = await prisma.round.findFirst({ orderBy: { roundNumber: "desc" } });
  const now = new Date();
  const startsAt = new Date(now);
  const day = startsAt.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  startsAt.setDate(startsAt.getDate() + diffToMonday);
  startsAt.setHours(0, 0, 0, 0);

  const endsAt = new Date(startsAt);
  endsAt.setDate(endsAt.getDate() + 6);
  endsAt.setHours(23, 59, 59, 999);

  return prisma.round.create({
    data: {
      roundNumber: (latest?.roundNumber ?? 0) + 1,
      year: startsAt.getFullYear(),
      month: startsAt.getMonth() + 1,
      weekOfMonth: Math.ceil(startsAt.getDate() / 7),
      startsAt,
      endsAt,
      status: "active",
    },
  });
}

export async function getWeeklyPrizes(): Promise<WeeklyPrizeItem[]> {
  const fallback: WeeklyPrizeItem[] = [
    { rank: 1, title: "프리미엄 상품 + 명예의 전당 배지", description: "주간 1위에게 제공되는 대표 리워드입니다." },
    { rank: 2, title: "스페셜 굿즈 + 주간 우수작 배지", description: "주간 2위에게 제공되는 스페셜 리워드입니다." },
    { rank: 3, title: "기념 리워드 + TOP3 인증 배지", description: "주간 3위에게 제공되는 기념 리워드입니다." },
  ];

  try {
    const activeRound = await prisma.round.findFirst({ where: { status: "active" } });

    if (!activeRound) {
      return fallback;
    }

    const prizes = await prisma.prize.findMany({
      where: { roundId: activeRound.id },
      orderBy: { rank: "asc" },
      take: 3,
    });

    if (prizes.length === 3) {
      return prizes.map((prize) => ({
        rank: prize.rank,
        title: prize.title,
        description: prize.description,
      }));
    }
  } catch {
    // Use fallback prize text when DB data is unavailable.
  }

  return fallback;
}