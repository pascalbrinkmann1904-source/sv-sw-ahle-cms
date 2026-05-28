import Link from "next/link";
import { createSponsor } from "@/lib/actions/sponsors";
import SponsorForm from "@/components/admin/SponsorForm";

export const dynamic = "force-dynamic";

export default function NewSponsorPage() {
  return (
    <div>
      <Link href="/admin/sponsoren" className="text-sm text-[var(--club-primary)] hover:underline">← Zurück</Link>
      <h1 className="mb-6 mt-2 text-2xl font-bold text-[var(--club-secondary)]">Neuer Sponsor</h1>
      <SponsorForm action={createSponsor} />
    </div>
  );
}
