import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, ctx: RouteContext<"/api/ticker/[id]">) {
  const { id } = await ctx.params;
  const matchId = Number(id);
  if (!Number.isInteger(matchId)) {
    return NextResponse.json({ error: "Ungültige ID" }, { status: 400 });
  }

  const match = await prisma.match.findUnique({
    where: { id: matchId },
    include: {
      team: true,
      tickerEvents: { orderBy: [{ minute: "desc" }, { createdAt: "desc" }] },
    },
  });

  if (!match) {
    return NextResponse.json({ error: "Nicht gefunden" }, { status: 404 });
  }

  return NextResponse.json({
    status: match.status,
    homeGoals: match.homeGoals,
    awayGoals: match.awayGoals,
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
  });
}
