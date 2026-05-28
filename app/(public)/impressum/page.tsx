import { getClub } from "@/lib/club";

export const dynamic = "force-dynamic";
export const metadata = { title: "Impressum" };

export default async function ImpressumPage() {
  const club = await getClub();
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-2xl font-bold text-[var(--club-secondary)]">Impressum</h1>
      <div className="whitespace-pre-wrap leading-relaxed text-stone-800">
        {club.impressum || "Es wurde noch kein Impressum hinterlegt."}
      </div>
    </div>
  );
}
