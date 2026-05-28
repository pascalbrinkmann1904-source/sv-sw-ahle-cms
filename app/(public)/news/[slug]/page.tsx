import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/format";
import { labelFor, ARTICLE_TYPES } from "@/lib/constants";

export const dynamic = "force-dynamic";

async function getArticle(slug: string) {
  return prisma.article.findUnique({
    where: { slug },
    include: { team: true, match: { include: { team: true } } },
  });
}

export async function generateMetadata(props: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const article = await getArticle(slug);
  return { title: article?.title ?? "Beitrag" };
}

export default async function ArticlePage(props: PageProps<"/news/[slug]">) {
  const { slug } = await props.params;
  const article = await getArticle(slug);
  if (!article || !article.published) notFound();

  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/news" className="text-sm text-[var(--club-primary)] hover:underline">
        ← Zurück zu den News
      </Link>

      <div className="mt-3 flex items-center gap-2 text-xs">
        <span className="rounded-full bg-[var(--club-primary)] px-2 py-0.5 font-semibold text-white">
          {labelFor(ARTICLE_TYPES, article.type)}
        </span>
        <span className="text-stone-400">{formatDate(article.publishedAt)}</span>
        {article.team && <span className="text-stone-400">· {article.team.name}</span>}
      </div>

      <h1 className="mt-2 text-3xl font-bold text-[var(--club-secondary)]">{article.title}</h1>
      {article.author && <p className="mt-1 text-sm text-stone-500">von {article.author}</p>}

      {article.imageUrl && (
        <div className="mt-5 overflow-hidden rounded-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={article.imageUrl} alt={article.title} className="w-full object-cover" />
        </div>
      )}

      <div className="mt-6 whitespace-pre-wrap text-lg leading-relaxed text-stone-800">
        {article.content}
      </div>

      {article.match && (
        <Link
          href={`/liveticker/${article.match.id}`}
          className="mt-8 flex items-center justify-between rounded-lg border border-stone-200 bg-white p-4 hover:border-[var(--club-primary)]"
        >
          <span className="font-medium">
            Zum Spiel: {article.match.isHome ? article.match.team.name : article.match.opponent} vs.{" "}
            {article.match.isHome ? article.match.opponent : article.match.team.name}
          </span>
          <span className="text-sm text-[var(--club-primary)]">Liveticker →</span>
        </Link>
      )}
    </article>
  );
}
