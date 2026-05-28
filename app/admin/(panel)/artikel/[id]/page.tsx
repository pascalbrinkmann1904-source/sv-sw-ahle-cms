import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { updateArticle } from "@/lib/actions/articles";
import ArticleForm from "@/components/admin/ArticleForm";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function EditArticlePage(props: PageProps<"/admin/artikel/[id]">) {
  const { id } = await props.params;
  const articleId = Number(id);
  const [article, teams, matches] = await Promise.all([
    prisma.article.findUnique({ where: { id: articleId } }),
    prisma.team.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, name: true } }),
    prisma.match.findMany({ orderBy: { kickoff: "desc" }, include: { team: true }, take: 50 }),
  ]);

  if (!article) notFound();

  const matchOptions = matches.map((m) => ({
    id: m.id,
    label: `${m.team.name} vs. ${m.opponent} (${formatDate(m.kickoff)})`,
  }));

  return (
    <div>
      <Link href="/admin/artikel" className="text-sm text-[var(--club-primary)] hover:underline">← Zurück</Link>
      <h1 className="mb-6 mt-2 text-2xl font-bold text-[var(--club-secondary)]">Beitrag bearbeiten</h1>
      <ArticleForm action={updateArticle} defaults={article} teams={teams} matches={matchOptions} />
    </div>
  );
}
