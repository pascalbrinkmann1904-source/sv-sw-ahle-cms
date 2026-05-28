import { getClub } from "@/lib/club";

export const dynamic = "force-dynamic";
export const metadata = { title: "Datenschutz" };

export default async function DatenschutzPage() {
  const club = await getClub();
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-2xl font-bold text-[var(--club-secondary)]">Datenschutzerklärung</h1>
      <div className="whitespace-pre-wrap leading-relaxed text-stone-800">
        {club.datenschutz || "Es wurde noch keine Datenschutzerklärung hinterlegt."}
      </div>
    </div>
  );
}
