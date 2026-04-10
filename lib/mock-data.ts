export type ContestEntry = {
  id: string;
  userId: string;
  title: string;
  description: string;
  url: string;
  thumbnailUrl: string;
  category: string;
  tags: string[];
  aiTools: string[];
  githubUrl?: string | null;
  buildHours?: number | null;
  votes: number;
  commentCount?: number;
  score: number;
  author: string;
  isDemo?: boolean;
};

export const featuredEntries: ContestEntry[] = [
  {
    id: "entry-1",
    userId: "user-1",
    title: "Vibe Planner",
    description: "AI가 일정을 자동 제안해주는 감성 생산성 웹앱",
    url: "https://example.com/vibe-planner",
    thumbnailUrl: "https://placehold.co/1200x720/fef3c7/92400e?text=Vibe+Planner",
    category: "웹 앱",
    tags: ["생산성", "플래너"],
    aiTools: ["ChatGPT", "Cursor"],
    githubUrl: "https://github.com/example/vibe-planner",
    buildHours: 18,
    votes: 342,
    commentCount: 12,
    score: 392,
    author: "홍바이브",
  },
  {
    id: "entry-2",
    userId: "user-2",
    title: "Prompt Arcade",
    description: "프롬프트 배틀을 즐기는 게임형 커뮤니티",
    url: "https://example.com/prompt-arcade",
    thumbnailUrl: "https://placehold.co/1200x720/fce7f3/9d174d?text=Prompt+Arcade",
    category: "웹 사이트",
    tags: ["게임", "커뮤니티"],
    aiTools: ["Claude", "ChatGPT"],
    githubUrl: "https://github.com/example/prompt-arcade",
    buildHours: 26,
    votes: 289,
    commentCount: 9,
    score: 324,
    author: "김코더",
  },
  {
    id: "entry-3",
    userId: "user-3",
    title: "Mood Recipe",
    description: "기분 기반 레시피를 추천해주는 모바일 웹",
    url: "https://example.com/mood-recipe",
    thumbnailUrl: "https://placehold.co/1200x720/dbeafe/1d4ed8?text=Mood+Recipe",
    category: "모바일 앱",
    tags: ["푸드", "추천"],
    aiTools: ["Gemini", "Cursor"],
    githubUrl: "https://github.com/example/mood-recipe",
    buildHours: 14,
    votes: 201,
    commentCount: 7,
    score: 254,
    author: "요리AI",
  },
  {
    id: "entry-4",
    userId: "user-4",
    title: "Focus Forest",
    description: "집중 시간을 시각화하는 가상 숲 대시보드",
    url: "https://example.com/focus-forest",
    thumbnailUrl: "https://placehold.co/1200x720/dcfce7/166534?text=Focus+Forest",
    category: "웹 앱",
    tags: ["타이머", "집중"],
    aiTools: ["Claude", "Cursor"],
    githubUrl: "https://github.com/example/focus-forest",
    buildHours: 11,
    votes: 167,
    commentCount: 5,
    score: 203,
    author: "박집중",
  },
  {
    id: "entry-5",
    userId: "user-5",
    title: "JobPitch AI",
    description: "포트폴리오를 1분 소개 영상 스크립트로 변환",
    url: "https://example.com/jobpitch",
    thumbnailUrl: "https://placehold.co/1200x720/e0f2fe/0f766e?text=JobPitch+AI",
    category: "웹 사이트",
    tags: ["취업", "포트폴리오"],
    aiTools: ["ChatGPT", "Claude"],
    githubUrl: "https://github.com/example/jobpitch-ai",
    buildHours: 16,
    votes: 150,
    commentCount: 4,
    score: 188,
    author: "이직중",
  },
  {
    id: "entry-6",
    userId: "user-6",
    title: "CodeVerse Extension",
    description: "문서 요약과 코드 설명을 동시에 해주는 익스텐션",
    url: "https://example.com/codeverse",
    thumbnailUrl: "https://placehold.co/1200x720/e2e8f0/334155?text=CodeVerse+Extension",
    category: "크롬 익스텐션",
    tags: ["개발도구", "요약"],
    aiTools: ["Claude", "Copilot"],
    githubUrl: "https://github.com/example/codeverse-extension",
    buildHours: 22,
    votes: 138,
    commentCount: 3,
    score: 176,
    author: "정확장",
  },
];

export const rankingByPeriod = {
  daily: featuredEntries,
  weekly: featuredEntries.map((entry, idx) => ({ ...entry, votes: entry.votes + 50 - idx * 5, score: entry.score + 70 - idx * 5 })),
  monthly: featuredEntries.map((entry, idx) => ({ ...entry, votes: entry.votes + 120 - idx * 8, score: entry.score + 180 - idx * 10 })),
  annual: featuredEntries.map((entry, idx) => ({ ...entry, votes: entry.votes + 500 - idx * 20, score: entry.score + 860 - idx * 35 })),
};

export const hallOfFame = [
  {
    year: 2025,
    title: "Prompt Arcade",
    champion: "김코더",
    score: 4980,
  },
  {
    year: 2024,
    title: "Deep Habit",
    champion: "박습관",
    score: 4510,
  },
  {
    year: 2023,
    title: "No-Code Wizard",
    champion: "최자동",
    score: 4290,
  },
];

export function findEntryById(id: string) {
  return featuredEntries.find((entry) => entry.id === id);
}

export function findEntriesByUserId(userId: string) {
  return featuredEntries.filter((entry) => entry.userId === userId);
}
