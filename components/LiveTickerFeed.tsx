"use client";

import { useEffect, useState } from "react";
import { TICKER_TYPES } from "@/lib/constants";
import MatchClock, { clockPhase } from "@/components/MatchClock";

export type TickerEventDTO = {
  id: number;
  minute: number | null;
  type: string;
  side: string | null;
  text: string;
};

type TickerState = {
  status: string;
  homeGoals: number | null;
  awayGoals: number | null;
  liveStartedAtMs: number | null;
  secondHalfStartedAtMs: number | null;
  halftime: boolean;
  events: TickerEventDTO[];
};

const iconFor = (type: string) => TICKER_TYPES.find((t) => t.value === type)?.icon ?? "•";

function EventItem({ event }: { event: TickerEventDTO }) {
  const highlight = event.type === "tor";
  return (
    <li
      className={`flex gap-3 rounded-lg border p-3 ${
        highlight ? "border-[var(--club-primary)] bg-[var(--club-primary)]/10" : "border-stone-200 bg-white"
      }`}
    >
      <div className="w-10 shrink-0 text-right font-mono text-sm font-bold text-stone-500">
        {event.minute !== null ? `${event.minute}'` : ""}
      </div>
      <div className="shrink-0 text-lg leading-none">{iconFor(event.type)}</div>
      <div className={`text-sm ${highlight ? "font-semibold" : ""}`}>{event.text}</div>
    </li>
  );
}

export default function LiveTickerFeed({
  matchId,
  initial,
  homeName,
  awayName,
}: {
  matchId: number;
  initial: TickerState;
  homeName: string;
  awayName: string;
}) {
  const [state, setState] = useState<TickerState>(initial);

  useEffect(() => {
    // Solange das Spiel nicht beendet ist, in Echtzeit nachladen (ohne Seiten-Reload)
    if (state.status === "beendet") return;
    let active = true;
    const tick = async () => {
      try {
        const res = await fetch(`/api/ticker/${matchId}`, { cache: "no-store" });
        if (!res.ok) return;
        const data: TickerState = await res.json();
        if (active) setState(data);
      } catch {
        // Netzwerkfehler ignorieren, nächster Tick versucht es erneut
      }
    };
    const interval = setInterval(tick, 10000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [matchId, state.status]);

  const isLive = state.status === "live";

  return (
    <div>
      <div className="mb-6 rounded-xl bg-[var(--club-secondary)] p-6 text-white">
        <div className="mb-2 flex items-center justify-center gap-2 text-sm">
          {isLive ? (
            <>
              <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" /> LIVE
              </span>
              <MatchClock
                phase={clockPhase(state.status, state.halftime, state.secondHalfStartedAtMs)}
                firstStartMs={state.liveStartedAtMs}
                secondStartMs={state.secondHalfStartedAtMs}
                className="font-mono text-base font-bold tabular-nums"
              />
            </>
          ) : (
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-semibold">Beendet</span>
          )}
        </div>
        <div className="flex items-center justify-center gap-4 text-center">
          <span className="flex-1 text-right text-lg font-bold">{homeName}</span>
          <span className="rounded-lg bg-white/10 px-4 py-2 font-mono text-2xl font-bold">
            {state.homeGoals ?? 0} : {state.awayGoals ?? 0}
          </span>
          <span className="flex-1 text-left text-lg font-bold">{awayName}</span>
        </div>
      </div>

      {state.events.length === 0 ? (
        <p className="text-stone-500">Noch keine Ticker-Meldungen.</p>
      ) : (
        <ul className="space-y-2">
          {state.events.map((e) => (
            <EventItem key={e.id} event={e} />
          ))}
        </ul>
      )}
    </div>
  );
}
