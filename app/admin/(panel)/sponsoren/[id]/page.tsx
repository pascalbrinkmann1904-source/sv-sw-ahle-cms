import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { updateSponsor } from "@/lib/actions/sponsors";
import SponsorForm from "@/components/admin/SponsorForm";

export const dynamic = "force-dynamic";

export default async function EditSponsorPage(props: PageProps<"/admin/sponsoren/[id]">) {
  const { id } = await props.params;
  const sponsor = await prisma.sponsor.findUnique({ where: { id: Number(id) } });
  if (!sponsor) notFound();

  return (
    <div>
      <Link href="/admin/sponsoren" className="text-sm text-[var(--club-primary)] hover:underline">← Zurück</Link>
      <h1 className="mb-6 mt-2 text-2xl font-bold text-[var(--club-secondary)]">Sponsor bearbeiten</h1>
      <SponsorForm action={updateSponsor} defaults={sponsor} />
    </div>
  );
}
