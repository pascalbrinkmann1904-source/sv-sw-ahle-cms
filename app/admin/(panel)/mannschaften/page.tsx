import Link from "next/link";
import { prisma } from "@/lib/db";
import { labelFor, TEAM_CATEGORIES } from "@/lib/constants";
import { deleteTeam } from "@/lib/actions/teams";
import DeleteButton from "@/components/admin/DeleteButton";

export const dynamic = "force-dynamic";

export default async function AdminTeamsPage() {
  const teams = await prisma.team.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { players: true } } },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--club-secondary)]">Mannschaften</h1>
        <Link href="/admin/mannschaften/neu" className="rounded-lg bg-[var(--club-primary)] px-4 py-2 text-sm font-semibold text-white">
          + Neue Mannschaft
        </Link>
      </div>

      {teams.length === 0 ? (
        <p className="text-stone-500">Noch keine Mannschaften.</p>
      ) : (
        <div className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
          {teams.map((t) => (
            <div key={t.id} className="flex items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <div className="font-medium text-[var(--club-secondary)]">{t.name}</div>
                <div className="text-xs text-stone-400">
                  {labelFor(TEAM_CATEGORIES, t.category)}
                  {t.league ? ` · ${t.league}` : ""} · {t._count.players} Spieler
                </div>
              </div>
              <Link href={`/admin/mannschaften/${t.id}`} className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium hover:bg-stone-50">
                Bearbeiten
              </Link>
              <DeleteButton action={deleteTeam} id={t.id} confirmText={`Mannschaft „${t.name}" inkl. Kader und Spielen löschen?`} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
