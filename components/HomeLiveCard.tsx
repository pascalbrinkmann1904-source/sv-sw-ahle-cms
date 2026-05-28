"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import MatchClock, { clockPhase } from "@/components/MatchClock";

type LiveState = {
  status: string;
  homeGoals: number | null;
  awayGoals: number | null;
  liveStartedAtMs: number | null;
  secondHalfStartedAtMs: number | null;
  halftime: boolean;
};

export default function HomeLiveCard({
  matchId,
  homeName,
  awayName,
  competition,
  initial,
}: {
  matchId: number;
  homeName: string;
  awayName: string;
  competition: string | null;
  initial: LiveState;
}) {
  const [s, setS] = useState<LiveState>(initial);

  useEffect(() => {
    if (s.status === "beendet") return;
    let active = true;
    const tick = async () => {
      try {
        const res = await fetch(`/api/ticker/${matchId}`, { cache: "no-store" });
        if (!res.ok) return;
        const data: LiveState = await res.json();
        if (active) setS(data);
      } catch {
        // nächster Tick versucht es erneut
      }
    };
    const interval = setInterval(tick, 10000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [matchId, s.status]);

  const phase = clockPhase(s.status, s.halftime, s.secondHalfStartedAtMs);

  return (
    <Link
      href={`/liveticker/${matchId}`}
      className="block rounded-xl bg-red-600 px-5 py-4 text-white shadow-lg transition hover:bg-red-700"
    >
      <div className="mb-2 flex items-center justify-center gap-2 text-sm">
        <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-xs font-bold">
          <span className="h-2 w-2 animate-pulse rounded-full bg-white" /> LIVE
        </span>
        {competition && <span className="text-white/80">{competition}</span>}
        <MatchClock
          phase={phase}
          firstStartMs={s.liveStartedAtMs}
          secondStartMs={s.secondHalfStartedAtMs}
          className="font-mono font-bold tabular-nums"
        />
      </div>

      <div className="flex items-center justify-center gap-4 text-center">
        <span className="flex-1 text-right text-lg font-bold">{homeName}</span>
        <span className="rounded-lg bg-white/15 px-4 py-2 font-mono text-2xl font-bold">
          {s.homeGoals ?? 0} : {s.awayGoals ?? 0}
        </span>
        <span className="flex-1 text-left text-lg font-bold">{awayName}</span>
      </div>

      <div className="mt-2 text-center text-sm font-medium text-white/90 underline">Zum Liveticker →</div>
    </Link>
  );
}
