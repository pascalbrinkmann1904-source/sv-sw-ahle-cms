import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { labelFor, TEAM_CATEGORIES, PLAYER_POSITIONS } from "@/lib/constants";
import MatchRow, { type MatchRowData } from "@/components/MatchRow";

export const dynamic = "force-dynamic";

async function getTeam(slug: string) {
  return prisma.team.findUnique({
    where: { slug },
    include: {
      players: { orderBy: [{ sortOrder: "asc" }, { shirtNumber: "asc" }] },
      matches: { orderBy: { kickoff: "asc" } },
      standings: { orderBy: { position: "asc" } },
    },
  });
}

export async function generateMetadata(props: PageProps<"/mannschaften/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const team = await getTeam(slug);
  return { title: team?.name ?? "Mannschaft" };
}

export default async function TeamPage(props: PageProps<"/mannschaften/[slug]">) {
  const { slug } = await props.params;
  const team = await getTeam(slug);
  if (!team) notFound();

  const rows: MatchRowData[] = team.matches.map((m) => ({ ...m, teamName: team.name }));

  return (
    <div className="space-y-10">
      <div>
        <Link href="/mannschaften" className="text-sm text-[var(--club-primary)] hover:underline">
          ← Alle Mannschaften
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-[var(--club-secondary)]">{team.name}</h1>
        <p className="text-stone-500">
          {labelFor(TEAM_CATEGORIES, team.category)}
          {team.league ? ` · ${team.league}` : ""}
        </p>
        {team.fussballdeUrl && (
          <a
            href={team.fussballdeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm font-medium text-[var(--club-primary)] hover:underline"
          >
            Auf fussball.de ansehen ↗
          </a>
        )}
      </div>

      <section>
        <h2 className="mb-4 text-xl font-bold text-[var(--club-secondary)]">Kader</h2>
        {team.players.length === 0 ? (
          <p className="text-stone-500">Noch keine Spieler eingetragen.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {team.players.map((p) => (
              <div key={p.id} className="flex items-center gap-3 rounded-lg border border-stone-200 bg-white p-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--club-primary)] text-lg font-bold text-white">
                  {p.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.photoUrl} alt="" className="h-full w-full object-cover" />
                  ) : (
                    (p.shirtNumber ?? "?")
                  )}
                </div>
                <div className="min-w-0">
                  <div className="truncate font-medium text-[var(--club-secondary)]">
                    {p.firstName} {p.lastName}
                  </div>
                  <div className="text-xs text-stone-500">
                    {labelFor(PLAYER_POSITIONS, p.position)}
                    {p.goals > 0 ? ` · ${p.goals} Tore` : ""}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold text-[var(--club-secondary)]">Spiele</h2>
        {rows.length === 0 ? (
          <p className="text-stone-500">Keine Spiele angelegt.</p>
        ) : (
          <div className="space-y-3">
            {rows.map((m) => (
              <MatchRow key={m.id} match={m} />
            ))}
          </div>
        )}
      </section>

      {team.standings.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-bold text-[var(--club-secondary)]">Tabelle {team.league}</h2>
          <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-stone-100 text-left text-stone-600">
                <tr>
                  <th className="px-3 py-2">#</th>
                  <th className="px-3 py-2">Verein</th>
                  <th className="px-3 py-2 text-center">Sp</th>
                  <th className="px-3 py-2 text-center">S</th>
                  <th className="px-3 py-2 text-center">U</th>
                  <th className="px-3 py-2 text-center">N</th>
                  <th className="px-3 py-2 text-center">Tore</th>
                  <th className="px-3 py-2 text-center">Pkt</th>
                </tr>
              </thead>
              <tbody>
                {team.standings.map((s) => (
                  <tr
                    key={s.id}
                    className={`border-t border-stone-100 ${s.isOwnClub ? "bg-[var(--club-primary)]/10 font-semibold" : ""}`}
                  >
                    <td className="px-3 py-2">{s.position}</td>
                    <td className="px-3 py-2">{s.teamName}</td>
                    <td className="px-3 py-2 text-center">{s.played}</td>
                    <td className="px-3 py-2 text-center">{s.won}</td>
                    <td className="px-3 py-2 text-center">{s.drawn}</td>
                    <td className="px-3 py-2 text-center">{s.lost}</td>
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
