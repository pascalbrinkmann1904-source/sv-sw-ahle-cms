import { prisma } from "@/lib/db";
import MatchRow, { type MatchRowData } from "@/components/MatchRow";
import FussballDeWidget from "@/components/FussballDeWidget";

export const dynamic = "force-dynamic";
export const metadata = { title: "Spielplan" };

export default async function SpielplanPage() {
  const teams = await prisma.team.findMany({
    orderBy: { sortOrder: "asc" },
    include: { matches: { orderBy: { kickoff: "asc" } } },
  });

  const relevantTeams = teams.filter((t) => t.fussballdeWettbewerb || t.matches.length > 0);

  return (
    <div className="space-y-10">
      <h1 className="text-2xl font-bold text-[var(--club-secondary)]">Spielplan</h1>
      {relevantTeams.length === 0 ? (
        <p className="text-stone-500">Noch keine Spiele angelegt.</p>
      ) : (
        relevantTeams.map((team) => {
          const rows: MatchRowData[] = team.matches.map((m) => ({ ...m, teamName: team.name }));
          return (
            <section key={team.id}>
              <h2 className="mb-3 text-lg font-bold text-[var(--club-secondary)]">
                {team.name}
                {team.league ? <span className="ml-2 text-sm font-normal text-stone-500">{team.league}</span> : null}
              </h2>
              {team.fussballdeWettbewerb ? (
                <FussballDeWidget wettbewerb={team.fussballdeWettbewerb} type="begegnungen" />
              ) : (
                <div className="space-y-3">
                  {rows.map((m) => (
                    <MatchRow key={m.id} match={m} />
                  ))}
                </div>
              )}
            </section>
          );
        })
      )}
    </div>
  );
}
