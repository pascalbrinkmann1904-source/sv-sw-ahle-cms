import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatDateTime } from "@/lib/format";
import { labelFor, MATCH_STATUS } from "@/lib/constants";
import { deleteMatch } from "@/lib/actions/matches";
import DeleteButton from "@/components/admin/DeleteButton";

export const dynamic = "force-dynamic";

export default async function AdminMatchesPage() {
  const matches = await prisma.match.findMany({ orderBy: { kickoff: "desc" }, include: { team: true } });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--club-secondary)]">Spiele</h1>
        <Link href="/admin/spiele/neu" className="rounded-lg bg-[var(--club-primary)] px-4 py-2 text-sm font-semibold text-white">
          + Neues Spiel
        </Link>
      </div>

      {matches.length === 0 ? (
        <p className="text-stone-500">Noch keine Spiele.</p>
      ) : (
        <div className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
          {matches.map((m) => {
            const home = m.isHome ? m.team.name : m.opponent;
            const away = m.isHome ? m.opponent : m.team.name;
            const score = m.homeGoals !== null && m.awayGoals !== null ? `${m.homeGoals}:${m.awayGoals}` : "–:–";
            return (
              <div key={m.id} className="flex items-center gap-3 p-4">
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-[var(--club-secondary)]">
                    {home} {score} {away}
                  </div>
                  <div className="text-xs text-stone-400">
                    {formatDateTime(m.kickoff)} · {m.team.name} · {labelFor(MATCH_STATUS, m.status)}
                  </div>
                </div>
                {m.status === "live" && (
                  <Link href={`/admin/liveticker/${m.id}`} className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white">
                    Ticker
                  </Link>
                )}
                <Link href={`/admin/spiele/${m.id}`} className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium hover:bg-stone-50">
                  Bearbeiten
                </Link>
                <DeleteButton action={deleteMatch} id={m.id} confirmText="Spiel löschen?" />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
