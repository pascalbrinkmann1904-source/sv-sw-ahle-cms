import Link from "next/link";
import { prisma } from "@/lib/db";
import { createMatch } from "@/lib/actions/matches";
import MatchForm from "@/components/admin/MatchForm";

export const dynamic = "force-dynamic";

export default async function NewMatchPage() {
  const teams = await prisma.team.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, name: true } });

  return (
    <div>
      <Link href="/admin/spiele" className="text-sm text-[var(--club-primary)] hover:underline">← Zurück</Link>
      <h1 className="mb-6 mt-2 text-2xl font-bold text-[var(--club-secondary)]">Neues Spiel</h1>
      {teams.length === 0 ? (
        <p className="text-stone-500">Bitte zuerst eine Mannschaft anlegen.</p>
      ) : (
        <MatchForm action={createMatch} teams={teams} defaults={{ teamId: teams[0].id }} />
      )}
    </div>
  );
}
