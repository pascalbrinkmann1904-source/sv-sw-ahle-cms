import Link from "next/link";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminTabelleIndex() {
  const teams = await prisma.team.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { standings: true } } },
  });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-[var(--club-secondary)]">Tabellen</h1>
      {teams.length === 0 ? (
        <p className="text-stone-500">Bitte zuerst eine Mannschaft anlegen.</p>
      ) : (
        <div className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
          {teams.map((t) => (
            <Link key={t.id} href={`/admin/tabelle/${t.id}`} className="flex items-center justify-between p-4 hover:bg-stone-50">
              <div>
                <div className="font-medium text-[var(--club-secondary)]">{t.name}</div>
                <div className="text-xs text-stone-400">
                  {t.league ?? "Liga nicht gesetzt"} · {t._count.standings} Tabellenzeilen
                </div>
              </div>
              <span className="text-sm text-[var(--club-primary)]">Tabelle pflegen →</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
