import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { updateMatch } from "@/lib/actions/matches";
import MatchForm from "@/components/admin/MatchForm";

export const dynamic = "force-dynamic";

export default async function EditMatchPage(props: PageProps<"/admin/spiele/[id]">) {
  const { id } = await props.params;
  const [match, teams] = await Promise.all([
    prisma.match.findUnique({ where: { id: Number(id) } }),
    prisma.team.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, name: true } }),
  ]);
  if (!match) notFound();

  return (
    <div>
      <Link href="/admin/spiele" className="text-sm text-[var(--club-primary)] hover:underline">← Zurück</Link>
      <h1 className="mb-6 mt-2 text-2xl font-bold text-[var(--club-secondary)]">Spiel bearbeiten</h1>
      <MatchForm action={updateMatch} defaults={match} teams={teams} />
    </div>
  );
}
