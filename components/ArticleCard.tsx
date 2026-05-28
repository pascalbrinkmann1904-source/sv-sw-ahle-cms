import Link from "next/link";
import { formatDate } from "@/lib/format";
import { labelFor, ARTICLE_TYPES } from "@/lib/constants";

export type ArticleCardData = {
  slug: string;
  title: string;
  type: string;
  excerpt: string | null;
  imageUrl: string | null;
  publishedAt: Date;
  teamName?: string | null;
};

const typeColors: Record<string, string> = {
  news: "bg-stone-200 text-stone-700",
  vorbericht: "bg-blue-100 text-blue-800",
  spielbericht: "bg-[var(--club-primary)] text-white",
};

export default function ArticleCard({ article }: { article: ArticleCardData }) {
  return (
    <Link
      href={`/news/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md"
    >
      <div className="aspect-[16/9] w-full overflow-hidden bg-stone-100">
        {article.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={article.imageUrl}
            alt={article.title}
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[var(--club-secondary)] text-4xl text-white/40">
            ⚽
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center gap-2 text-xs">
          <span className={`rounded-full px-2 py-0.5 font-semibold ${typeColors[article.type] ?? typeColors.news}`}>
            {labelFor(ARTICLE_TYPES, article.type)}
          </span>
          <span className="text-stone-400">{formatDate(article.publishedAt)}</span>
        </div>
        <h3 className="mb-1 font-bold leading-snug text-[var(--club-secondary)] group-hover:text-[var(--club-primary)]">
          {article.title}
        </h3>
        {article.excerpt && <p className="line-clamp-3 text-sm text-stone-600">{article.excerpt}</p>}
      </div>
    </Link>
  );
}
