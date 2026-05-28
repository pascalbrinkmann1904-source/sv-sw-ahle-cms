import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import LiveTickerAdmin from "@/components/admin/LiveTickerAdmin";

export const dynamic = "force-dynamic";

export default async function ManageTickerPage(props: PageProps<"/admin/liveticker/[id]">) {
  const { id } = await props.params;
  const matchId = Number(id);
  const match = await prisma.match.findUnique({
    where: { id: matchId },
    include: {
      team: { include: { players: { orderBy: [{ sortOrder: "asc" }, { shirtNumber: "asc" }] } } },
      tickerEvents: { orderBy: [{ minute: "desc" }, { createdAt: "desc" }] },
    },
  });
  if (!match) notFound();

  const ourSide = match.isHome ? "heim" : "gast";
  const home = match.isHome ? match.team.name : match.opponent;
  const away = match.isHome ? match.opponent : match.team.name;
  const squad = match.team.players.map((p) => `${p.firstName} ${p.lastName}`.trim());

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/liveticker" className="text-sm text-[var(--club-primary)] hover:underline">← Zurück</Link>
        <h1 className="mb-1 mt-2 text-2xl font-bold text-[var(--club-secondary)]">{home} vs. {away}</h1>
        <Link href={`/liveticker/${match.id}`} target="_blank" className="text-sm text-stone-500 hover:underline">
          Öffentlichen Ticker ansehen ↗
        </Link>
      </div>

      <LiveTickerAdmin
        matchId={match.id}
        ourSide={ourSide}
        ourTeamName={match.team.name}
        opponentName={match.opponent}
        squad={squad}
        kickoffMs={match.kickoff.getTime()}
        initial={{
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
        }}
      />
    </div>
  );
}
