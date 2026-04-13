"use client";

import { Heart } from "lucide-react";
import { useState, useTransition } from "react";

type EntryVoteButtonProps = {
  entryId: string;
  initialVotes: number;
  initialHasVoted: boolean;
  canVote: boolean;
};

export function EntryVoteButton({ entryId, initialVotes, initialHasVoted, canVote }: EntryVoteButtonProps) {
  const [votes, setVotes] = useState(initialVotes);
  const [hasVoted, setHasVoted] = useState(initialHasVoted);
  const [isPending, startTransition] = useTransition();

  const handleVote = () => {
    if (!canVote || isPending) {
      return;
    }

    startTransition(async () => {
      try {
        const res = await fetch(`/api/entries/${entryId}/vote`, {
          method: "POST",
        });

        if (res.status === 401) {
          window.alert("로그인이 필요합니다. 로그인 페이지로 이동합니다.");
          window.location.href = "/login";
          return;
        }

        if (!res.ok) {
          const payload = (await res.json().catch(() => null)) as { error?: string } | null;
          window.alert(payload?.error ?? "투표 처리 중 오류가 발생했습니다.");
          return;
        }

        const payload = (await res.json()) as {
          hasVoted: boolean;
          voteCount: number;
        };

        setHasVoted(payload.hasVoted);
        setVotes(payload.voteCount);
        window.alert(payload.hasVoted ? "투표가 반영되었습니다." : "투표가 취소되었습니다.");
      } catch {
        window.alert("네트워크 오류로 투표 처리에 실패했습니다.");
        // Ignore transient client errors and keep current UI state.
      }
    });
  };

  return (
    <button
      type="button"
      onClick={handleVote}
      disabled={!canVote || isPending}
      className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
        hasVoted
          ? "bg-rose-100 text-rose-700"
          : "bg-rose-50 text-rose-700 hover:bg-rose-100"
      } ${!canVote ? "cursor-not-allowed opacity-50" : ""}`}
      title={canVote ? "하트를 누르면 투표됩니다." : "본인 작품/운영자 계정은 투표할 수 없습니다."}
    >
      <span className="inline-flex items-center gap-1">
        <Heart className={`size-7 ${hasVoted ? "fill-current" : ""}`} />
        {votes}
      </span>
    </button>
  );
}
