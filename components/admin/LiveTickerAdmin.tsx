"use client";

import { useEffect, useState, useTransition } from "react";
import {
  tickerAddEvent,
  tickerDeleteEvent,
  tickerHalftime,
  tickerSecondHalf,
  tickerSetStatus,
  type TickerState,
} from "@/lib/actions/ticker";
import { TICKER_TYPES, labelFor } from "@/lib/constants";
import MatchClock, { clockPhase } from "@/components/MatchClock";

const iconFor = (t: string) => TICKER_TYPES.find((x) => x.value === t)?.icon ?? "•";

// Event-Typen, die im Eingabe-Raster als Schnellbuttons erscheinen
const QUICK_TYPES = ["tor", "grosschance", "gelb", "gelbrot", "rot", "wechsel", "info"] as const;
type QuickType = (typeof QUICK_TYPES)[number];

export default function LiveTickerAdmin({
  matchId,
  ourSide,
  ourTeamName,
  opponentName,
  squad,
  kickoffMs,
  initial,
}: {
  matchId: number;
  ourSide: "heim" | "gast";
  ourTeamName: string;
  opponentName: string;
  squad: string[];
  kickoffMs: number;
  initial: TickerState;
}) {
  const [state, setState] = useState<TickerState>(initial);
  const [pending, startTransition] = useTransition();

  const [side, setSide] = useState<"heim" | "gast">(ourSide);
  const [type, setType] = useState<QuickType>("tor");
  const [player, setPlayer] = useState("");
  const [playerIn, setPlayerIn] = useState("");
  const [playerOut, setPlayerOut] = useState("");
  const [note, setNote] = useState("");
  const [minute, setMinute] = useState("");

  const homeName = ourSide === "heim" ? ourTeamName : opponentName;
  const awayName = ourSide === "heim" ? opponentName : ourTeamName;
  const isLive = state.status === "live";
  const teamLabelFor = (s: "heim" | "gast") => (s === ourSide ? ourTeamName : opponentName);
  const showSquad = side === ourSide && squad.length > 0;

  const phase = clockPhase(state.status, state.halftime, state.secondHalfStartedAtMs);

  // Minutenvorschlag automatisch mitlaufen lassen, je nach Spielphase
  useEffect(() => {
    if (phase === "halftime") {
      setMinute("45");
      return;
    }
    if (phase !== "first" && phase !== "second") return;
    const base = phase === "second" ? state.secondHalfStartedAtMs ?? kickoffMs : state.liveStartedAtMs ?? kickoffMs;
    const offset = phase === "second" ? 45 : 0;
    const update = () => {
      const m = offset + Math.floor((Date.now() - base) / 60000) + 1;
      if (m >= 1 && m <= 130) setMinute(String(m));
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, [phase, state.liveStartedAtMs, state.secondHalfStartedAtMs, kickoffMs]);

  const run = (fn: () => Promise<TickerState>) => {
    startTransition(async () => {
      const next = await fn();
      setState(next);
    });
  };

  const minuteNum = () => {
    const n = parseInt(minute, 10);
    return Number.isNaN(n) ? null : n;
  };

  const buildText = (): string => {
    const team = teamLabelFor(side);
    const p = player.trim();
    let base: string;
    switch (type) {
      case "tor":
        base = p ? `Tor durch ${p}` : `Tor für ${team}`;
        break;
      case "grosschance":
        base = p ? `Großchance für ${p} (${team})` : `Großchance für ${team}`;
        break;
      case "gelb":
        base = p ? `Gelbe Karte für ${p} (${team})` : `Gelbe Karte (${team})`;
        break;
      case "gelbrot":
        base = p ? `Gelb-Rote Karte für ${p} (${team})` : `Gelb-Rote Karte (${team})`;
        break;
      case "rot":
        base = p ? `Rote Karte für ${p} (${team})` : `Rote Karte (${team})`;
        break;
      case "wechsel": {
        const inP = playerIn.trim();
        const outP = playerOut.trim();
        if (inP && outP) base = `Wechsel (${team}): ${inP} kommt für ${outP}`;
        else if (inP) base = `Wechsel (${team}): ${inP} kommt ins Spiel`;
        else base = `Wechsel (${team})`;
        break;
      }
      default:
        base = note.trim();
        return base;
    }
    const n = note.trim();
    return n ? `${base} – ${n}` : base;
  };

  const addEvent = () => {
    const text = buildText();
    if (!text) return;
    run(() => tickerAddEvent({ matchId, type, side, minute: minuteNum(), text }));
    setPlayer("");
    setPlayerIn("");
    setPlayerOut("");
    setNote("");
  };

  const statusBtn =
    "rounded-lg px-4 py-2 text-sm font-semibold transition disabled:opacity-50";

  return (
    <div className="space-y-6">
      {/* Anzeigetafel */}
      <div className="rounded-xl bg-[var(--club-secondary)] p-5 text-white">
        <div className="mb-2 flex items-center justify-center gap-2">
          {isLive ? (
            <>
              <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" /> LIVE
              </span>
              <MatchClock
                phase={phase}
                firstStartMs={state.liveStartedAtMs}
                secondStartMs={state.secondHalfStartedAtMs}
                className="font-mono text-sm font-bold tabular-nums"
              />
            </>
          ) : (
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-semibold">
              {labelFor([{ value: "geplant", label: "Geplant" }, { value: "beendet", label: "Beendet" }], state.status)}
            </span>
          )}
        </div>
        <div className="flex items-center justify-center gap-4 text-center">
          <span className="flex-1 text-right font-bold">{homeName}</span>
          <span className="rounded-lg bg-white/10 px-4 py-2 font-mono text-2xl font-bold">
            {state.homeGoals} : {state.awayGoals}
          </span>
          <span className="flex-1 text-left font-bold">{awayName}</span>
        </div>
      </div>

      {/* Spielsteuerung */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => run(() => tickerSetStatus(matchId, "live", minuteNum()))}
          disabled={pending}
          className={`${statusBtn} bg-[var(--club-primary)] text-white`}
        >
          ▶ Anpfiff (1. HZ)
        </button>
        <button
          onClick={() => run(() => tickerHalftime(matchId))}
          disabled={pending || phase !== "first"}
          className={`${statusBtn} border border-stone-300 bg-white text-stone-700`}
        >
          ⏸ Halbzeit
        </button>
        <button
          onClick={() => run(() => tickerSecondHalf(matchId))}
          disabled={pending || phase !== "halftime"}
          className={`${statusBtn} border border-stone-300 bg-white text-stone-700`}
        >
          ▶ 2. Halbzeit
        </button>
        <button
          onClick={() => run(() => tickerSetStatus(matchId, "beendet", minuteNum()))}
          disabled={pending || !isLive}
          className={`${statusBtn} border border-stone-300 bg-white text-stone-700`}
        >
          ⏹ Abpfiff (Beenden)
        </button>
      </div>

      {/* Ereignis erfassen */}
      <div className="space-y-4 rounded-xl border border-stone-200 bg-white p-5">
        <h2 className="font-semibold text-[var(--club-secondary)]">Ereignis erfassen</h2>

        {/* Mannschaft */}
        <div className="flex gap-2">
          {(["heim", "gast"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSide(s)}
              className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium ${
                side === s ? "border-[var(--club-primary)] bg-[var(--club-primary)]/10" : "border-stone-300"
              }`}
            >
              {teamLabelFor(s)}
            </button>
          ))}
        </div>

        {/* Typ */}
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-7">
          {QUICK_TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`flex flex-col items-center gap-1 rounded-lg border px-2 py-2 text-xs font-medium ${
                type === t ? "border-[var(--club-primary)] bg-[var(--club-primary)]/10" : "border-stone-300"
              }`}
            >
              <span className="text-base">{iconFor(t)}</span>
              {labelFor(TICKER_TYPES, t)}
            </button>
          ))}
        </div>

        {/* Spieler / Felder je nach Typ */}
        {type === "wechsel" ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Kommt ins Spiel</span>
              <input
                list={showSquad ? "squad-list" : undefined}
                value={playerIn}
                onChange={(e) => setPlayerIn(e.target.value)}
                placeholder="Spieler"
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Geht raus</span>
              <input
                list={showSquad ? "squad-list" : undefined}
                value={playerOut}
                onChange={(e) => setPlayerOut(e.target.value)}
                placeholder="Spieler"
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
              />
            </label>
          </div>
        ) : type !== "info" ? (
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">Spieler {side === ourSide ? "" : "(Gegner – frei eintippen)"}</span>
            <input
              list={showSquad ? "squad-list" : undefined}
              value={player}
              onChange={(e) => setPlayer(e.target.value)}
              placeholder="Name eingeben oder auswählen"
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
            />
          </label>
        ) : null}

        {squad.length > 0 && (
          <datalist id="squad-list">
            {squad.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        )}

        <div className="grid gap-3 sm:grid-cols-[6rem_1fr]">
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">Minute</span>
            <input
              value={minute}
              onChange={(e) => setMinute(e.target.value)}
              inputMode="numeric"
              placeholder="z.B. 45"
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-stone-700">
              {type === "info" ? "Meldung" : "Zusatz (optional)"}
            </span>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={type === "info" ? "Was ist passiert?" : "Details, z.B. Vorlagengeber"}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
            />
          </label>
        </div>

        <button
          onClick={addEvent}
          disabled={pending}
          className="rounded-lg bg-[var(--club-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
        >
          {type === "tor" ? "⚽ Tor +1 & Meldung" : "Meldung hinzufügen"}
        </button>
      </div>

      {/* Verlauf */}
      <section>
        <h2 className="mb-3 font-semibold text-[var(--club-secondary)]">Verlauf ({state.events.length})</h2>
        {state.events.length === 0 ? (
          <p className="text-stone-500">Noch keine Meldungen.</p>
        ) : (
          <div className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
            {state.events.map((e) => (
              <div key={e.id} className="flex items-center gap-3 p-3">
                <span className="w-10 text-right font-mono text-sm text-stone-500">
                  {e.minute !== null ? `${e.minute}'` : ""}
                </span>
                <span className="text-base">{iconFor(e.type)}</span>
                <span className="flex-1 text-sm">{e.text}</span>
                <button
                  onClick={() => run(() => tickerDeleteEvent(matchId, e.id))}
                  disabled={pending}
                  className="rounded-lg border border-red-300 px-2 py-1 text-sm font-medium text-red-700 transition hover:bg-red-50 disabled:opacity-50"
                  title="Löschen"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
