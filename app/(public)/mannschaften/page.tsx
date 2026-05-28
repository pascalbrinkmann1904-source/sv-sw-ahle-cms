import Link from "next/link";
import { prisma } from "@/lib/db";
import { labelFor, TEAM_CATEGORIES } from "@/lib/constants";

export const dynamic = "force-dynamic";
export const metadata = { title: "Mannschaften" };

export default async function TeamsPage() {
  const teams = await prisma.team.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { players: true } } },
  });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-[var(--club-secondary)]">Mannschaften</h1>
      {teams.length === 0 ? (
        <p className="text-stone-500">Noch keine Mannschaften angelegt.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teams.map((team) => (
            <Link
              key={team.id}
              href={`/mannschaften/${team.slug}`}
              className="flex flex-col rounded-xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-[var(--club-primary)] hover:shadow-md"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-[var(--club-primary)]">
                {labelFor(TEAM_CATEGORIES, team.category)}
              </span>
              <span className="mt-1 text-lg font-bold text-[var(--club-secondary)]">{team.name}</span>
              {team.league && <span className="text-sm text-stone-500">{team.league}</span>}
              <span className="mt-3 text-sm text-stone-400">{team._count.players} Spieler im Kader</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
