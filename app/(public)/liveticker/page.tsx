import { prisma } from "@/lib/db";
import MatchRow, { type MatchRowData } from "@/components/MatchRow";
import PushButton from "@/components/PushButton";
import { getPublicKey } from "@/lib/push";

export const dynamic = "force-dynamic";
export const metadata = { title: "Liveticker" };

export default async function LivetickerPage() {
  const matches = await prisma.match.findMany({
    where: { status: { in: ["live", "beendet"] } },
    orderBy: [{ status: "asc" }, { kickoff: "desc" }],
    take: 25,
    include: { team: true },
  });

  const rows: MatchRowData[] = matches.map((m) => ({ ...m, teamName: m.team.name }));
  const live = rows.filter((m) => m.status === "live");
  const finished = rows.filter((m) => m.status === "beendet");

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-[var(--club-secondary)]">Liveticker</h1>
        <PushButton vapidPublicKey={getPublicKey()} />
      </div>

      {live.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-bold text-red-600">Jetzt live</h2>
          <div className="space-y-3">
            {live.map((m) => (
              <MatchRow key={m.id} match={m} />
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-3 text-lg font-bold text-[var(--club-secondary)]">Abgeschlossene Spiele</h2>
        {finished.length === 0 ? (
          <p className="text-stone-500">Noch keine getickerten Spiele.</p>
        ) : (
          <div className="space-y-3">
            {finished.map((m) => (
              <MatchRow key={m.id} match={m} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
