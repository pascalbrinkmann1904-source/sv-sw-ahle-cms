import Link from "next/link";
import { prisma } from "@/lib/db";
import { labelFor, SPONSOR_TIERS } from "@/lib/constants";
import { deleteSponsor } from "@/lib/actions/sponsors";
import DeleteButton from "@/components/admin/DeleteButton";

export const dynamic = "force-dynamic";

export default async function AdminSponsorsPage() {
  const sponsors = await prisma.sponsor.findMany({ orderBy: [{ tier: "asc" }, { sortOrder: "asc" }] });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--club-secondary)]">Sponsoren</h1>
        <Link href="/admin/sponsoren/neu" className="rounded-lg bg-[var(--club-primary)] px-4 py-2 text-sm font-semibold text-white">
          + Neuer Sponsor
        </Link>
      </div>

      {sponsors.length === 0 ? (
        <p className="text-stone-500">Noch keine Sponsoren.</p>
      ) : (
        <div className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
          {sponsors.map((s) => (
            <div key={s.id} className="flex items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <div className="font-medium text-[var(--club-secondary)]">{s.name}</div>
                <div className="text-xs text-stone-400">{labelFor(SPONSOR_TIERS, s.tier)}</div>
              </div>
              <Link href={`/admin/sponsoren/${s.id}`} className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium hover:bg-stone-50">
                Bearbeiten
              </Link>
              <DeleteButton action={deleteSponsor} id={s.id} confirmText={`Sponsor „${s.name}" löschen?`} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
