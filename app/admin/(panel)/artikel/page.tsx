import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/format";
import { labelFor, ARTICLE_TYPES } from "@/lib/constants";
import { deleteArticle } from "@/lib/actions/articles";
import DeleteButton from "@/components/admin/DeleteButton";

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage() {
  const articles = await prisma.article.findMany({ orderBy: { publishedAt: "desc" } });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--club-secondary)]">News &amp; Berichte</h1>
        <Link href="/admin/artikel/neu" className="rounded-lg bg-[var(--club-primary)] px-4 py-2 text-sm font-semibold text-white">
          + Neuer Beitrag
        </Link>
      </div>

      {articles.length === 0 ? (
        <p className="text-stone-500">Noch keine Beiträge.</p>
      ) : (
        <div className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
          {articles.map((a) => (
            <div key={a.id} className="flex items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600">
                    {labelFor(ARTICLE_TYPES, a.type)}
                  </span>
                  {!a.published && <span className="rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-700">Entwurf</span>}
                  <span className="text-xs text-stone-400">{formatDate(a.publishedAt)}</span>
                </div>
                <div className="mt-1 truncate font-medium text-[var(--club-secondary)]">{a.title}</div>
              </div>
              <Link href={`/admin/artikel/${a.id}`} className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium hover:bg-stone-50">
                Bearbeiten
              </Link>
              <DeleteButton action={deleteArticle} id={a.id} confirmText={`Beitrag „${a.title}" löschen?`} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
