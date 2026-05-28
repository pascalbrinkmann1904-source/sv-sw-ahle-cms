import Link from "next/link";
import { prisma } from "@/lib/db";
import { createArticle } from "@/lib/actions/articles";
import ArticleForm from "@/components/admin/ArticleForm";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function NewArticlePage() {
  const [teams, matches] = await Promise.all([
    prisma.team.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, name: true } }),
    prisma.match.findMany({ orderBy: { kickoff: "desc" }, include: { team: true }, take: 50 }),
  ]);

  const matchOptions = matches.map((m) => ({
    id: m.id,
    label: `${m.team.name} vs. ${m.opponent} (${formatDate(m.kickoff)})`,
  }));

  return (
    <div>
      <Link href="/admin/artikel" className="text-sm text-[var(--club-primary)] hover:underline">← Zurück</Link>
      <h1 className="mb-6 mt-2 text-2xl font-bold text-[var(--club-secondary)]">Neuer Beitrag</h1>
      <ArticleForm action={createArticle} teams={teams} matches={matchOptions} />
    </div>
  );
}
