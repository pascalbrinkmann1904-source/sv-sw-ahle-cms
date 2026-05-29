import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { formatDateTime } from "@/lib/format";
import LiveTickerFeed, { type TickerEventDTO } from "@/components/LiveTickerFeed";
import PushButton from "@/components/PushButton";
import { getPublicKey } from "@/lib/push";

export const dynamic = "force-dynamic";

async function getMatch(id: number) {
  if (!Number.isInteger(id)) return null;
  return prisma.match.findUnique({
    where: { id },
    include: {
      team: true,
      tickerEvents: { orderBy: [{ minute: "desc" }, { createdAt: "desc" }] },
    },
  });
}

export async function generateMetadata(props: PageProps<"/liveticker/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const match = await getMatch(Number(id));
  if (!match) return { title: "Liveticker" };
  const home = match.isHome ? match.team.name : match.opponent;
  const away = match.isHome ? match.opponent : match.team.name;
  return { title: `${home} vs. ${away}` };
}

export default async function TickerDetailPage(props: PageProps<"/liveticker/[id]">) {
  const { id } = await props.params;
  const match = await getMatch(Number(id));
  if (!match) notFound();

  const homeName = match.isHome ? match.team.name : match.opponent;
  const awayName = match.isHome ? match.opponent : match.team.name;
  const events: TickerEventDTO[] = match.tickerEvents.map((e) => ({
    id: e.id,
    minute: e.minute,
    type: e.type,
    side: e.side,
    text: e.text,
  }));

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/liveticker" className="text-sm text-[var(--club-primary)] hover:underline">
        ← Alle Liveticker
      </Link>

      <p className="mt-3 text-center text-sm text-stone-500">
        {match.competition ? `${match.competition} · ` : ""}
        {formatDateTime(match.kickoff)}
        {match.location ? ` · ${match.location}` : ""}
      </p>

      <div className="mt-4 flex justify-center">
        <PushButton vapidPublicKey={getPublicKey()} />
      </div>

      <div className="mt-3">
        <LiveTickerFeed
          matchId={match.id}
          homeName={homeName}
          awayName={awayName}
          initial={{
            status: match.status,
            homeGoals: match.homeGoals,
            awayGoals: match.awayGoals,
            liveStartedAtMs: match.liveStartedAt ? match.liveStartedAt.getTime() : null,
            secondHalfStartedAtMs: match.secondHalfStartedAt ? match.secondHalfStartedAt.getTime() : null,
            halftime: match.halftime,
            events,
          }}
        />
      </div>

      {match.preview && (
        <section className="mt-8">
          <h2 className="mb-2 text-lg font-bold text-[var(--club-secondary)]">Vorbericht</h2>
          <p className="whitespace-pre-wrap leading-relaxed text-stone-800">{match.preview}</p>
        </section>
      )}

      {match.report && (
        <section className="mt-8">
          <h2 className="mb-2 text-lg font-bold text-[var(--club-secondary)]">Spielbericht</h2>
          <p className="whitespace-pre-wrap leading-relaxed text-stone-800">{match.report}</p>
        </section>
      )}
    </div>
  );
}
