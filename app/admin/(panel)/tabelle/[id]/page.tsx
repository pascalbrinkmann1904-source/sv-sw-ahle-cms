import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { addStanding, updateStanding, deleteStanding } from "@/lib/actions/standings";
import SubmitButton from "@/components/admin/SubmitButton";
import DeleteButton from "@/components/admin/DeleteButton";

export const dynamic = "force-dynamic";

const numInput = "w-14 rounded border border-stone-300 px-2 py-1 text-center text-sm";

export default async function ManageTablePage(props: PageProps<"/admin/tabelle/[id]">) {
  const { id } = await props.params;
  const teamId = Number(id);
  const team = await prisma.team.findUnique({
    where: { id: teamId },
    include: { standings: { orderBy: { position: "asc" } } },
  });
  if (!team) notFound();

  return (
    <div className="space-y-8">
      <div>
        <Link href="/admin/tabelle" className="text-sm text-[var(--club-primary)] hover:underline">← Zurück</Link>
        <h1 className="mb-1 mt-2 text-2xl font-bold text-[var(--club-secondary)]">Tabelle: {team.name}</h1>
        <p className="text-sm text-stone-500">{team.league}</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-stone-500">
            <tr>
              <th className="px-2 py-1">Pos</th>
              <th className="px-2 py-1">Verein</th>
              <th className="px-2 py-1">Sp</th>
              <th className="px-2 py-1">S</th>
              <th className="px-2 py-1">U</th>
              <th className="px-2 py-1">N</th>
              <th className="px-2 py-1">Tore+</th>
              <th className="px-2 py-1">Tore−</th>
              <th className="px-2 py-1">Pkt</th>
              <th className="px-2 py-1">Eigen</th>
              <th className="px-2 py-1"></th>
            </tr>
          </thead>
          <tbody>
            {team.standings.map((s) => (
              <tr key={s.id} className="border-t border-stone-100">
                <td colSpan={11} className="py-1">
                  <form action={updateStanding} className="flex flex-wrap items-center gap-1">
                    <input type="hidden" name="id" value={s.id} />
                    <input name="position" type="number" defaultValue={s.position} className={numInput} />
                    <input name="teamName" defaultValue={s.teamName} className="min-w-40 flex-1 rounded border border-stone-300 px-2 py-1 text-sm" />
                    <input name="played" type="number" defaultValue={s.played} className={numInput} />
                    <input name="won" type="number" defaultValue={s.won} className={numInput} />
                    <input name="drawn" type="number" defaultValue={s.drawn} className={numInput} />
                    <input name="lost" type="number" defaultValue={s.lost} className={numInput} />
                    <input name="goalsFor" type="number" defaultValue={s.goalsFor} className={numInput} />
                    <input name="goalsAgainst" type="number" defaultValue={s.goalsAgainst} className={numInput} />
                    <input name="points" type="number" defaultValue={s.points} className={numInput} />
                    <label className="flex items-center px-1">
                      <input name="isOwnClub" type="checkbox" defaultChecked={s.isOwnClub} className="h-4 w-4" />
                    </label>
                    <SubmitButton className="!px-3 !py-1">OK</SubmitButton>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {team.standings.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {team.standings.map((s) => (
            <DeleteButton key={s.id} action={deleteStanding} id={s.id} label={`× ${s.position}. ${s.teamName}`} confirmText={`Zeile „${s.teamName}" löschen?`} />
          ))}
        </div>
      )}

      <section className="rounded-xl border border-stone-200 bg-white p-5">
        <h2 className="mb-4 font-semibold text-[var(--club-secondary)]">Zeile hinzufügen</h2>
        <form action={addStanding} className="flex flex-wrap items-end gap-2">
          <input type="hidden" name="teamId" value={team.id} />
          <label className="text-xs">Pos<input name="position" type="number" defaultValue={team.standings.length + 1} className={`${numInput} block`} /></label>
          <label className="text-xs">Verein<input name="teamName" required className="block min-w-48 rounded border border-stone-300 px-2 py-1 text-sm" /></label>
          <label className="text-xs">Sp<input name="played" type="number" defaultValue={0} className={`${numInput} block`} /></label>
          <label className="text-xs">S<input name="won" type="number" defaultValue={0} className={`${numInput} block`} /></label>
          <label className="text-xs">U<input name="drawn" type="number" defaultValue={0} className={`${numInput} block`} /></label>
          <label className="text-xs">N<input name="lost" type="number" defaultValue={0} className={`${numInput} block`} /></label>
          <label className="text-xs">Tore+<input name="goalsFor" type="number" defaultValue={0} className={`${numInput} block`} /></label>
          <label className="text-xs">Tore−<input name="goalsAgainst" type="number" defaultValue={0} className={`${numInput} block`} /></label>
          <label className="text-xs">Pkt<input name="points" type="number" defaultValue={0} className={`${numInput} block`} /></label>
          <label className="flex items-center gap-1 text-xs">Eigen<input name="isOwnClub" type="checkbox" className="h-4 w-4" /></label>
          <SubmitButton>Hinzufügen</SubmitButton>
        </form>
      </section>
    </div>
  );
}
