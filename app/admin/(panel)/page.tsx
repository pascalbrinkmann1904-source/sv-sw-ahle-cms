import Link from "next/link";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

const cards = [
  { href: "/admin/artikel", label: "News & Berichte", key: "articles" },
  { href: "/admin/mannschaften", label: "Mannschaften", key: "teams" },
  { href: "/admin/spiele", label: "Spiele", key: "matches" },
  { href: "/admin/sponsoren", label: "Sponsoren", key: "sponsors" },
] as const;

export default async function AdminDashboard() {
  const [articles, teams, matches, sponsors, live] = await Promise.all([
    prisma.article.count(),
    prisma.team.count(),
    prisma.match.count(),
    prisma.sponsor.count(),
    prisma.match.findMany({ where: { status: "live" }, include: { team: true } }),
  ]);

  const counts: Record<string, number> = { articles, teams, matches, sponsors };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-[var(--club-secondary)]">Dashboard</h1>

      {live.length > 0 && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <h2 className="mb-2 font-semibold text-red-700">Aktuell live</h2>
          <ul className="space-y-1">
            {live.map((m) => (
              <li key={m.id}>
                <Link href={`/admin/liveticker/${m.id}`} className="text-red-700 underline">
                  {m.isHome ? m.team.name : m.opponent} vs. {m.isHome ? m.opponent : m.team.name} – Ticker pflegen →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {cards.map((c) => (
          <Link
            key={c.key}
            href={c.href}
            className="rounded-xl border border-stone-200 bg-white p-5 transition hover:border-[var(--club-primary)] hover:shadow-md"
          >
            <div className="text-3xl font-bold text-[var(--club-primary)]">{counts[c.key]}</div>
            <div className="mt-1 text-sm text-stone-600">{c.label}</div>
          </Link>
        ))}
      </div>

      <div className="rounded-xl border border-stone-200 bg-white p-5">
        <h2 className="mb-3 font-semibold text-[var(--club-secondary)]">Schnellzugriff</h2>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/artikel/neu" className="rounded-lg bg-[var(--club-primary)] px-3 py-2 text-sm font-medium text-white">
            + Neuer Beitrag
          </Link>
          <Link href="/admin/spiele/neu" className="rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium">
            + Neues Spiel
          </Link>
          <Link href="/admin/mannschaften/neu" className="rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium">
            + Neue Mannschaft
          </Link>
          <Link href="/admin/sponsoren/neu" className="rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium">
            + Neuer Sponsor
          </Link>
        </div>
      </div>
    </div>
  );
}
