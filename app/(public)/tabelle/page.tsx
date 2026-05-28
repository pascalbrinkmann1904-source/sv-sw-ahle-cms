import { prisma } from "@/lib/db";
import FussballDeWidget from "@/components/FussballDeWidget";

export const dynamic = "force-dynamic";
export const metadata = { title: "Tabelle" };

export default async function TabellePage() {
  const teams = await prisma.team.findMany({
    orderBy: { sortOrder: "asc" },
    include: { standings: { orderBy: { position: "asc" } } },
  });

  const teamsWithTable = teams.filter((t) => t.fussballdeWettbewerb || t.standings.length > 0);

  return (
    <div className="space-y-10">
      <h1 className="text-2xl font-bold text-[var(--club-secondary)]">Tabellen</h1>
      {teamsWithTable.length === 0 ? (
        <p className="text-stone-500">Noch keine Tabelle gepflegt.</p>
      ) : (
        teamsWithTable.map((team) => (
          <section key={team.id}>
            <h2 className="mb-3 text-lg font-bold text-[var(--club-secondary)]">
              {team.name}
              {team.league ? <span className="ml-2 text-sm font-normal text-stone-500">{team.league}</span> : null}
            </h2>
            {team.fussballdeWettbewerb ? (
              <FussballDeWidget wettbewerb={team.fussballdeWettbewerb} type="tabelle" />
            ) : (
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
                      <th className="px-3 py-2 text-center">Diff</th>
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
                        <td className="px-3 py-2 text-center">{s.goalsFor - s.goalsAgainst}</td>
                        <td className="px-3 py-2 text-center font-bold">{s.points}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))
      )}
    </div>
  );
}
