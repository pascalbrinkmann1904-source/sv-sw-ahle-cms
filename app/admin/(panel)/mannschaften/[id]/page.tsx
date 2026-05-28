import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { updateTeam } from "@/lib/actions/teams";
import { createPlayer, deletePlayer } from "@/lib/actions/players";
import TeamForm from "@/components/admin/TeamForm";
import { Field, Input, Select } from "@/components/admin/fields";
import SubmitButton from "@/components/admin/SubmitButton";
import DeleteButton from "@/components/admin/DeleteButton";
import { PLAYER_POSITIONS, labelFor } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function EditTeamPage(props: PageProps<"/admin/mannschaften/[id]">) {
  const { id } = await props.params;
  const teamId = Number(id);
  const team = await prisma.team.findUnique({
    where: { id: teamId },
    include: { players: { orderBy: [{ sortOrder: "asc" }, { shirtNumber: "asc" }] } },
  });
  if (!team) notFound();

  return (
    <div className="space-y-10">
      <div>
        <Link href="/admin/mannschaften" className="text-sm text-[var(--club-primary)] hover:underline">← Zurück</Link>
        <h1 className="mb-6 mt-2 text-2xl font-bold text-[var(--club-secondary)]">{team.name} bearbeiten</h1>
        <TeamForm action={updateTeam} defaults={team} />
      </div>

      <section>
        <h2 className="mb-4 text-xl font-bold text-[var(--club-secondary)]">Kader</h2>

        {team.players.length > 0 && (
          <div className="mb-6 divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
            {team.players.map((p) => (
              <div key={p.id} className="flex items-center gap-3 p-3">
                <span className="w-8 text-center font-mono text-sm text-stone-500">{p.shirtNumber ?? "–"}</span>
                <div className="flex-1">
                  <div className="font-medium">{p.firstName} {p.lastName}</div>
                  <div className="text-xs text-stone-400">
                    {labelFor(PLAYER_POSITIONS, p.position)} · {p.appearances} Sp · {p.goals} Tore · {p.assists} Vorl.
                  </div>
                </div>
                <DeleteButton action={deletePlayer} id={p.id} label="Entfernen" confirmText={`${p.firstName} ${p.lastName} entfernen?`} />
              </div>
            ))}
          </div>
        )}

        <form action={createPlayer} className="space-y-4 rounded-xl border border-stone-200 bg-white p-5">
          <input type="hidden" name="teamId" value={team.id} />
          <h3 className="font-semibold text-[var(--club-secondary)]">Spieler hinzufügen</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Vorname"><Input name="firstName" required /></Field>
            <Field label="Nachname"><Input name="lastName" required /></Field>
            <Field label="Position"><Select name="position" options={PLAYER_POSITIONS} defaultValue="feld" /></Field>
            <Field label="Rückennummer"><Input name="shirtNumber" type="number" /></Field>
            <Field label="Spiele"><Input name="appearances" type="number" defaultValue={0} /></Field>
            <Field label="Tore"><Input name="goals" type="number" defaultValue={0} /></Field>
            <Field label="Vorlagen"><Input name="assists" type="number" defaultValue={0} /></Field>
            <Field label="Foto-URL"><Input name="photoUrl" /></Field>
          </div>
          <SubmitButton>Spieler hinzufügen</SubmitButton>
        </form>
      </section>
    </div>
  );
}
