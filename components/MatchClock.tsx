"use client";

import { useEffect, useState } from "react";

export type ClockPhase = "first" | "halftime" | "second" | null;

/** Ermittelt die Spielphase für die Uhr. */
export function clockPhase(status: string, halftime: boolean, secondStartMs: number | null): ClockPhase {
  if (status !== "live") return null;
  if (halftime) return "halftime";
  if (secondStartMs) return "second";
  return "first";
}

const SECOND_HALF_BASE = 45 * 60; // Sekunden, ab denen die 2. Halbzeit zählt

/**
 * Live mitlaufende Spieluhr (MM:SS).
 * - 1. Halbzeit: zählt ab Anpfiff, läuft auch über 45:00 hinaus weiter.
 * - Halbzeitpause: zeigt "Halbzeit" (Uhr steht).
 * - 2. Halbzeit: zählt ab 45:00 weiter.
 */
export default function MatchClock({
  phase,
  firstStartMs,
  secondStartMs,
  className = "",
}: {
  phase: ClockPhase;
  firstStartMs: number | null;
  secondStartMs: number | null;
  className?: string;
}) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (phase !== "first" && phase !== "second") return;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [phase]);

  if (!phase) return null;

  if (phase === "halftime") {
    return <span className={className}>Halbzeit</span>;
  }

  let totalSeconds: number;
  if (phase === "second") {
    const base = secondStartMs ?? now;
    totalSeconds = SECOND_HALF_BASE + Math.max(0, Math.floor((now - base) / 1000));
  } else {
    const base = firstStartMs ?? now;
    totalSeconds = Math.max(0, Math.floor((now - base) / 1000));
  }

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <span className={className}>
      <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-red-500 align-middle" />
      {minutes}:{pad(seconds)}
    </span>
  );
}
