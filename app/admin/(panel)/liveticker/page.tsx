import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatDateTime } from "@/lib/format";
import { labelFor, MATCH_STATUS } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function AdminTickerIndex() {
  const matches = await prisma.match.findMany({
    orderBy: [{ status: "asc" }, { kickoff: "desc" }],
    include: { team: true, _count: { select: { tickerEvents: true } } },
    take: 40,
  });

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-[var(--club-secondary)]">Liveticker</h1>
      <p className="mb-6 text-sm text-stone-500">
        Wähle ein Spiel, um den Ticker zu pflegen. Setze den Status auf „Live", damit der Ticker auf der Website live aktualisiert wird.
      </p>

      {matches.length === 0 ? (
        <p className="text-stone-500">Bitte zuerst ein Spiel anlegen.</p>
      ) : (
        <div className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
          {matches.map((m) => {
            const home = m.isHome ? m.team.name : m.opponent;
            const away = m.isHome ? m.opponent : m.team.name;
            return (
              <Link key={m.id} href={`/admin/liveticker/${m.id}`} className="flex items-center justify-between p-4 hover:bg-stone-50">
                <div>
                  <div className="flex items-center gap-2 font-medium text-[var(--club-secondary)]">
                    {m.status === "live" && <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">LIVE</span>}
                    {home} vs. {away}
                  </div>
                  <div className="text-xs text-stone-400">
                    {formatDateTime(m.kickoff)} · {labelFor(MATCH_STATUS, m.status)} · {m._count.tickerEvents} Meldungen
                  </div>
                </div>
                <span className="text-sm text-[var(--club-primary)]">Ticker →</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
