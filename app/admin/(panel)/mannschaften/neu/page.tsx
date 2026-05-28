import Link from "next/link";
import { createTeam } from "@/lib/actions/teams";
import TeamForm from "@/components/admin/TeamForm";

export const dynamic = "force-dynamic";

export default function NewTeamPage() {
  return (
    <div>
      <Link href="/admin/mannschaften" className="text-sm text-[var(--club-primary)] hover:underline">← Zurück</Link>
      <h1 className="mb-6 mt-2 text-2xl font-bold text-[var(--club-secondary)]">Neue Mannschaft</h1>
      <TeamForm action={createTeam} />
    </div>
  );
}
