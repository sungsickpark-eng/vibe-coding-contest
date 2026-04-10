import { prisma } from '@/lib/db'
import { redis } from '@/lib/redis'
import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  // Vercel Cron 인증
  const authHeader = req.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const now = new Date()
  const kstOffset = 9 * 60 * 60 * 1000
  const kstNow = new Date(now.getTime() + kstOffset)
  const dayOfWeek = kstNow.getDay() // 0 = 일요일
  const dayOfMonth = kstNow.getDate()

  console.log(`[Cron] 실행 시각 KST: ${kstNow.toISOString()}`)

  // 1. Supabase 일시정지 방지 ping
  await prisma.$queryRaw`SELECT 1`
  console.log('[Cron] DB ping 완료')

  // 2. 매일: 전날 일간 랭킹 확정 + 보너스 지급
  await runDailySnapshot(kstNow)

  // 3. 일요일: 주간 랭킹 확정 + 다음 회차 생성
  if (dayOfWeek === 0) {
    await runWeeklyClose(kstNow)
  }

  // 4. 매월 1일: 월간 점수 집계
  if (dayOfMonth === 1) {
    await runMonthlySnapshot(kstNow)
  }

  return NextResponse.json({ ok: true, executedAt: kstNow.toISOString() })
}

async function runDailySnapshot(kstNow: Date) {
  // 전날 날짜 계산
  const yesterday = new Date(kstNow)
  yesterday.setDate(yesterday.getDate() - 1)
  const periodKey = yesterday.toISOString().slice(0, 10) // 'YYYY-MM-DD'

  console.log(`[Cron] 일간 스냅샷 시작: ${periodKey}`)

  if (!redis) {
    console.log('[Cron] Redis 미설정으로 일간 스냅샷을 건너뜁니다')
    return
  }

  // Redis에서 일간 랭킹 가져오기
  const rankingKey = `ranking:daily:${periodKey}`
  const topEntries = await redis.zrange(rankingKey, 0, 99, { rev: true, withScores: true })

  // 상위 3위 보너스 점수
  const bonusMap: Record<number, number> = { 0: 10, 1: 5, 2: 3 }

  for (let i = 0; i < topEntries.length; i += 2) {
    const entryId = topEntries[i] as string
    const score = Number(topEntries[i + 1])
    const rank = Math.floor(i / 2)
    const bonusScore = bonusMap[rank] ?? 0

    await prisma.scoreSnapshot.upsert({
      where: { entryId_periodType_periodKey: { entryId, periodType: 'daily', periodKey } },
      create: {
        entryId,
        periodType: 'daily',
        periodKey,
        voteCount: score,
        bonusScore,
        totalScore: score + bonusScore,
        rank: rank + 1,
      },
      update: {
        voteCount: score,
        bonusScore,
        totalScore: score + bonusScore,
        rank: rank + 1,
      },
    })
  }

  console.log(`[Cron] 일간 스냅샷 완료: ${topEntries.length / 2}개 처리`)
}

async function runWeeklyClose(kstNow: Date) {
  console.log('[Cron] 주간 마감 시작')

  // 현재 활성 회차 마감
  const activeRound = await prisma.round.findFirst({
    where: { status: 'active' },
  })

  if (activeRound) {
    await prisma.round.update({
      where: { id: activeRound.id },
      data: { status: 'closed' },
    })
    console.log(`[Cron] 회차 ${activeRound.roundNumber} 마감 완료`)
  }

  // 다음 회차 생성
  const lastRound = await prisma.round.findFirst({
    orderBy: { roundNumber: 'desc' },
  })

  const nextRoundNumber = (lastRound?.roundNumber ?? 0) + 1
  const nextMonday = new Date(kstNow)
  nextMonday.setDate(nextMonday.getDate() + 1) // 월요일
  nextMonday.setHours(0, 0, 0, 0)

  const nextSunday = new Date(nextMonday)
  nextSunday.setDate(nextSunday.getDate() + 6)
  nextSunday.setHours(23, 59, 59, 999)

  await prisma.round.create({
    data: {
      roundNumber: nextRoundNumber,
      year: nextMonday.getFullYear(),
      month: nextMonday.getMonth() + 1,
      weekOfMonth: Math.ceil(nextMonday.getDate() / 7),
      startsAt: nextMonday,
      endsAt: nextSunday,
      status: 'active',
    },
  })

  console.log(`[Cron] ${nextRoundNumber}회차 생성 완료`)
}

async function runMonthlySnapshot(kstNow: Date) {
  const lastMonth = new Date(kstNow)
  lastMonth.setMonth(lastMonth.getMonth() - 1)
  const periodKey = `${lastMonth.getFullYear()}-${String(lastMonth.getMonth() + 1).padStart(2, '0')}`

  console.log(`[Cron] 월간 스냅샷 시작: ${periodKey}`)

  // 해당 월 주간 스냅샷 합산
  const weeklySnapshots = await prisma.scoreSnapshot.groupBy({
    by: ['entryId'],
    where: {
      periodType: 'weekly',
      periodKey: { startsWith: periodKey },
    },
    _sum: { totalScore: true },
    orderBy: { _sum: { totalScore: 'desc' } },
  })

  for (let i = 0; i < weeklySnapshots.length; i++) {
    const { entryId, _sum } = weeklySnapshots[i]
    const totalScore = _sum.totalScore ?? 0

    await prisma.scoreSnapshot.upsert({
      where: { entryId_periodType_periodKey: { entryId, periodType: 'monthly', periodKey } },
      create: { entryId, periodType: 'monthly', periodKey, totalScore, rank: i + 1 },
      update: { totalScore, rank: i + 1 },
    })
  }

  console.log(`[Cron] 월간 스냅샷 완료`)
}
