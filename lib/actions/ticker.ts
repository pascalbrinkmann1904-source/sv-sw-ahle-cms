"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { sendPushToAll } from "@/lib/push";

export type TickerEventState = {
  id: number;
  minute: number | null;
  type: string;
  side: string | null;
  text: string;
};

export type TickerState = {
  status: string;
  homeGoals: number;
  awayGoals: number;
  liveStartedAtMs: number | null;
  secondHalfStartedAtMs: number | null;
  halftime: boolean;
  events: TickerEventState[];
};

function revalidate(matchId: number) {
  revalidatePath(`/admin/liveticker/${matchId}`);
  revalidatePath(`/liveticker/${matchId}`);
  revalidatePath("/liveticker");
  revalidatePath("/");
}

/** Push-Benachrichtigung mit aktuellem Spielkontext verschicken (Fehler werden ignoriert). */
async function notifyMatch(
  matchId: number,
  make: (ctx: { home: string; away: string; homeGoals: number; awayGoals: number }) => { title: string; body: string },
) {
  try {
    const m = await prisma.match.findUnique({ where: { id: matchId }, include: { team: true } });
    if (!m) return;
    const home = m.isHome ? m.team.name : m.opponent;
    const away = m.isHome ? m.opponent : m.team.name;
    const { title, body } = make({ home, away, homeGoals: m.homeGoals ?? 0, awayGoals: m.awayGoals ?? 0 });
    await sendPushToAll({ title, body, url: `/liveticker/${matchId}` });
  } catch {
    // Push darf den Ticker nie blockieren
  }
}

async function loadState(matchId: number): Promise<TickerState> {
  const match = await prisma.match.findUniqueOrThrow({
    where: { id: matchId },
    include: { tickerEvents: { orderBy: [{ minute: "desc" }, { createdAt: "desc" }] } },
  });
  return {
    status: match.status,
    homeGoals: match.homeGoals ?? 0,
    awayGoals: match.awayGoals ?? 0,
    liveStartedAtMs: match.liveStartedAt ? match.liveStartedAt.getTime() : null,
    secondHalfStartedAtMs: match.secondHalfStartedAt ? match.secondHalfStartedAt.getTime() : null,
    halftime: match.halftime,
    events: match.tickerEvents.map((e) => ({
      id: e.id,
      minute: e.minute,
      type: e.type,
      side: e.side,
      text: e.text,
    })),
  };
}

const STATUS_EVENT: Record<string, { type: string; text: string }> = {
  live: { type: "anpfiff", text: "Anpfiff – das Spiel läuft!" },
  beendet: { type: "abpfiff", text: "Abpfiff – Spielende." },
};

export async function tickerSetStatus(matchId: number, status: string, minute: number | null): Promise<TickerState> {
  await requireAuth();
  // Beim Anpfiff (1. Halbzeit) Uhr zurücksetzen und Startzeitpunkt setzen
  await prisma.match.update({
    where: { id: matchId },
    data:
      status === "live"
        ? { status, liveStartedAt: new Date(), secondHalfStartedAt: null, halftime: false }
        : { status },
  });

  const ev = STATUS_EVENT[status];
  if (ev) {
    await prisma.tickerEvent.create({
      data: { matchId, type: ev.type, text: ev.text, minute: status === "live" ? 0 : minute },
    });
  }

  // Push: Anpfiff / Abpfiff
  if (status === "live") {
    await notifyMatch(matchId, ({ home, away }) => ({ title: "🟢 Anpfiff", body: `${home} – ${away}` }));
  } else if (status === "beendet") {
    await notifyMatch(matchId, ({ home, away, homeGoals, awayGoals }) => ({
      title: "⏹ Abpfiff",
      body: `Endstand: ${home} ${homeGoals}:${awayGoals} ${away}`,
    }));
  }

  revalidate(matchId);
  return loadState(matchId);
}

export async function tickerHalftime(matchId: number): Promise<TickerState> {
  await requireAuth();
  await prisma.match.update({ where: { id: matchId }, data: { halftime: true } });
  await prisma.tickerEvent.create({
    data: { matchId, type: "halbzeit", text: "Halbzeit.", minute: 45 },
  });
  revalidate(matchId);
  return loadState(matchId);
}

export async function tickerSecondHalf(matchId: number): Promise<TickerState> {
  await requireAuth();
  await prisma.match.update({
    where: { id: matchId },
    data: { status: "live", halftime: false, secondHalfStartedAt: new Date() },
  });
  await prisma.tickerEvent.create({
    data: { matchId, type: "anpfiff", text: "Anpfiff 2. Halbzeit – weiter geht's!", minute: 45 },
  });
  revalidate(matchId);
  return loadState(matchId);
}

export type AddEventInput = {
  matchId: number;
  type: string;
  side: "heim" | "gast" | null;
  minute: number | null;
  text: string;
};

export async function tickerAddEvent(input: AddEventInput): Promise<TickerState> {
  await requireAuth();
  const { matchId, type, side, minute, text } = input;

  await prisma.tickerEvent.create({
    data: { matchId, type, side, minute, text: text || "" },
  });

  // Bei einem Tor den Spielstand der betreffenden Seite um 1 erhöhen
  if (type === "tor" && (side === "heim" || side === "gast")) {
    const match = await prisma.match.findUniqueOrThrow({ where: { id: matchId } });
    await prisma.match.update({
      where: { id: matchId },
      data:
        side === "heim"
          ? { homeGoals: (match.homeGoals ?? 0) + 1 }
          : { awayGoals: (match.awayGoals ?? 0) + 1 },
    });
    // Push: Tor (mit aktualisiertem Spielstand)
    await notifyMatch(matchId, ({ home, away, homeGoals, awayGoals }) => ({
      title: "⚽ Tor!",
      body: `${home} ${homeGoals}:${awayGoals} ${away}`,
    }));
  }

  revalidate(matchId);
  return loadState(matchId);
}

export async function tickerDeleteEvent(matchId: number, eventId: number): Promise<TickerState> {
  await requireAuth();
  const ev = await prisma.tickerEvent.findUnique({ where: { id: eventId } });
  if (ev && ev.matchId === matchId) {
    await prisma.tickerEvent.delete({ where: { id: eventId } });
    // Beim Löschen eines Tors den Spielstand korrigieren (nicht unter 0)
    if (ev.type === "tor" && (ev.side === "heim" || ev.side === "gast")) {
      const match = await prisma.match.findUniqueOrThrow({ where: { id: matchId } });
      await prisma.match.update({
        where: { id: matchId },
        data:
          ev.side === "heim"
            ? { homeGoals: Math.max(0, (match.homeGoals ?? 0) - 1) }
            : { awayGoals: Math.max(0, (match.awayGoals ?? 0) - 1) },
      });
    }
  }
  revalidate(matchId);
  return loadState(matchId);
}
