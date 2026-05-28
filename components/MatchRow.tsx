import Link from "next/link";
import { formatDateTime } from "@/lib/format";

export type MatchRowData = {
  id: number;
  teamName: string;
  opponent: string;
  isHome: boolean;
  kickoff: Date;
  location: string | null;
  competition: string | null;
  homeGoals: number | null;
  awayGoals: number | null;
  status: string;
};

function StatusBadge({ status }: { status: string }) {
  if (status === "live") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-0.5 text-xs font-semibold text-white">
        <span className="h-2 w-2 animate-pulse rounded-full bg-white" /> LIVE
      </span>
    );
  }
  if (status === "beendet") {
    return <span className="rounded-full bg-stone-200 px-2 py-0.5 text-xs font-semibold text-stone-700">Beendet</span>;
  }
  return null;
}

export default function MatchRow({ match }: { match: MatchRowData }) {
  const home = match.isHome ? match.teamName : match.opponent;
  const away = match.isHome ? match.opponent : match.teamName;
  const showScore = match.homeGoals !== null && match.awayGoals !== null;

  return (
    <Link
      href={`/liveticker/${match.id}`}
      className="flex items-center gap-3 rounded-lg border border-stone-200 bg-white p-3 transition hover:border-[var(--club-primary)] hover:shadow-sm"
    >
      <div className="w-28 shrink-0 text-xs text-stone-500">
        <div>{formatDateTime(match.kickoff)}</div>
        {match.competition && <div className="mt-0.5 font-medium text-stone-400">{match.competition}</div>}
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className={`font-medium ${match.isHome ? "text-[var(--club-secondary)]" : ""}`}>{home}</span>
          <span className="shrink-0 font-mono text-sm">{showScore ? match.homeGoals : ""}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className={`font-medium ${!match.isHome ? "text-[var(--club-secondary)]" : ""}`}>{away}</span>
          <span className="shrink-0 font-mono text-sm">{showScore ? match.awayGoals : ""}</span>
        </div>
      </div>
      <div className="w-16 shrink-0 text-right">
        <StatusBadge status={match.status} />
      </div>
    </Link>
  );
}
