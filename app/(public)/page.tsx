import Link from "next/link";
import { prisma } from "@/lib/db";
import ArticleCard from "@/components/ArticleCard";
import MatchRow, { type MatchRowData } from "@/components/MatchRow";
import HomeLiveCard from "@/components/HomeLiveCard";

export const dynamic = "force-dynamic";

function toMatchRow(m: {
  id: number;
  opponent: string;
  isHome: boolean;
  kickoff: Date;
  location: string | null;
  competition: string | null;
  homeGoals: number | null;
  awayGoals: number | null;
  status: string;
  team: { name: string };
}): MatchRowData {
  return { ...m, teamName: m.team.name };
}

export default async function HomePage() {
  const now = new Date();
  const [liveMatches, articles, upcoming, recent, topStandings] = await Promise.all([
    prisma.match.findMany({ where: { status: "live" }, include: { team: true } }),
    prisma.article.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      take: 6,
      include: { team: true },
    }),
    prisma.match.findMany({
      where: { status: "geplant", kickoff: { gte: now } },
      orderBy: { kickoff: "asc" },
      take: 4,
      include: { team: true },
    }),
    prisma.match.findMany({
      where: { status: "beendet" },
      orderBy: { kickoff: "desc" },
      take: 4,
      include: { team: true },
    }),
    prisma.standing.findMany({
      orderBy: [{ teamId: "asc" }, { position: "asc" }],
      take: 6,
      include: { team: true },
    }),
  ]);

  return (
    <div className="space-y-12">
      {liveMatches.map((m) => (
        <HomeLiveCard
          key={m.id}
          matchId={m.id}
          homeName={m.isHome ? m.team.name : m.opponent}
          awayName={m.isHome ? m.opponent : m.team.name}
          competition={m.competition}
          initial={{
            status: m.status,
            homeGoals: m.homeGoals,
            awayGoals: m.awayGoals,
            liveStartedAtMs: m.liveStartedAt ? m.liveStartedAt.getTime() : null,
            secondHalfStartedAtMs: m.secondHalfStartedAt ? m.secondHalfStartedAt.getTime() : null,
            halftime: m.halftime,
          }}
        />
      ))}

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h1 className="text-2xl font-bold text-[var(--club-secondary)]">Aktuelles</h1>
          <Link href="/news" className="text-sm font-medium text-[var(--club-primary)] hover:underline">
            Alle News →
          </Link>
        </div>
        {articles.length === 0 ? (
          <p className="text-stone-500">Noch keine Beiträge veröffentlicht.</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <ArticleCard key={a.slug} article={{ ...a, teamName: a.team?.name }} />
            ))}
          </div>
        )}
      </section>

      <div className="grid gap-10 lg:grid-cols-2">
        <section>
          <h2 className="mb-4 text-xl font-bold text-[var(--club-secondary)]">Nächste Spiele</h2>
          <div className="space-y-3">
            {upcoming.length === 0 ? (
              <p className="text-stone-500">Keine anstehenden Spiele.</p>
            ) : (
              upcoming.map((m) => <MatchRow key={m.id} match={toMatchRow(m)} />)
            )}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-bold text-[var(--club-secondary)]">Letzte Ergebnisse</h2>
          <div className="space-y-3">
            {recent.length === 0 ? (
              <p className="text-stone-500">Noch keine Ergebnisse.</p>
            ) : (
              recent.map((m) => <MatchRow key={m.id} match={toMatchRow(m)} />)
            )}
          </div>
        </section>
      </div>

      {topStandings.length > 0 && (
        <section>
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-xl font-bold text-[var(--club-secondary)]">Tabelle</h2>
            <Link href="/tabelle" className="text-sm font-medium text-[var(--club-primary)] hover:underline">
              Komplette Tabelle →
            </Link>
          </div>
          <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-stone-100 text-left text-stone-600">
                <tr>
                  <th className="px-3 py-2">#</th>
                  <th className="px-3 py-2">Verein</th>
                  <th className="px-3 py-2 text-center">Sp</th>
                  <th className="px-3 py-2 text-center">Tore</th>
                  <th className="px-3 py-2 text-center">Pkt</th>
                </tr>
              </thead>
              <tbody>
                {topStandings.map((s) => (
                  <tr
                    key={s.id}
                    className={`border-t border-stone-100 ${s.isOwnClub ? "bg-[var(--club-primary)]/10 font-semibold" : ""}`}
                  >
                    <td className="px-3 py-2">{s.position}</td>
                    <td className="px-3 py-2">{s.teamName}</td>
                    <td className="px-3 py-2 text-center">{s.played}</td>
                    <td className="px-3 py-2 text-center">
                      {s.goalsFor}:{s.goalsAgainst}
                    </td>
                    <td className="px-3 py-2 text-center font-bold">{s.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
