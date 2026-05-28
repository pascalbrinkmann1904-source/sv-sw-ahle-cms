import { prisma } from "@/lib/db";
import ArticleCard from "@/components/ArticleCard";

export const dynamic = "force-dynamic";
export const metadata = { title: "News" };

export default async function NewsPage() {
  const articles = await prisma.article.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
    include: { team: true },
  });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-[var(--club-secondary)]">News &amp; Berichte</h1>
      {articles.length === 0 ? (
        <p className="text-stone-500">Noch keine Beiträge veröffentlicht.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={{ ...a, teamName: a.team?.name }} />
          ))}
        </div>
      )}
    </div>
  );
}
