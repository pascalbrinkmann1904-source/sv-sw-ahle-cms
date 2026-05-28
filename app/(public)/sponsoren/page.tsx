import { prisma } from "@/lib/db";
import { SPONSOR_TIERS, labelFor } from "@/lib/constants";

export const dynamic = "force-dynamic";
export const metadata = { title: "Sponsoren" };

export default async function SponsorenPage() {
  const sponsors = await prisma.sponsor.findMany({ orderBy: [{ tier: "asc" }, { sortOrder: "asc" }] });

  const byTier = SPONSOR_TIERS.map((tier) => ({
    ...tier,
    sponsors: sponsors.filter((s) => s.tier === tier.value),
  })).filter((group) => group.sponsors.length > 0);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-bold text-[var(--club-secondary)]">Unsere Sponsoren</h1>
        <p className="mt-2 text-stone-600">
          Ohne die Unterstützung unserer Partner wäre der Vereinssport nicht möglich. Vielen Dank!
        </p>
      </div>

      {byTier.length === 0 ? (
        <p className="text-stone-500">Noch keine Sponsoren eingetragen.</p>
      ) : (
        byTier.map((group) => (
          <section key={group.value}>
            <h2 className="mb-4 text-lg font-bold text-[var(--club-secondary)]">{labelFor(SPONSOR_TIERS, group.value)}</h2>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {group.sponsors.map((s) => {
                const inner = (
                  <div className="flex h-28 flex-col items-center justify-center rounded-xl border border-stone-200 bg-white p-4 text-center transition hover:border-[var(--club-primary)] hover:shadow-md">
                    {s.logoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={s.logoUrl} alt={s.name} className="max-h-16 max-w-full object-contain" />
                    ) : (
                      <span className="font-semibold text-[var(--club-secondary)]">{s.name}</span>
                    )}
                  </div>
                );
                return s.websiteUrl ? (
                  <a key={s.id} href={s.websiteUrl} target="_blank" rel="noopener noreferrer">
                    {inner}
                  </a>
                ) : (
                  <div key={s.id}>{inner}</div>
                );
              })}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
