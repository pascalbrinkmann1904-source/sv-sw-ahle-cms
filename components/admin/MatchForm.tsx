import Link from "next/link";
import { Field, Input, Select, Textarea } from "@/components/admin/fields";
import SubmitButton from "@/components/admin/SubmitButton";
import { MATCH_STATUS } from "@/lib/constants";
import { toDateTimeLocal } from "@/lib/format";

type MatchDefaults = {
  id?: number;
  teamId?: number;
  opponent?: string;
  isHome?: boolean;
  kickoff?: Date;
  location?: string | null;
  competition?: string | null;
  homeGoals?: number | null;
  awayGoals?: number | null;
  status?: string;
  preview?: string | null;
  report?: string | null;
};

export default function MatchForm({
  action,
  defaults = {},
  teams,
}: {
  action: (formData: FormData) => void | Promise<void>;
  defaults?: MatchDefaults;
  teams: { id: number; name: string }[];
}) {
  const teamOptions = teams.map((t) => ({ value: String(t.id), label: t.name }));
  const kickoff = defaults.kickoff ?? new Date();

  return (
    <form action={action} className="max-w-2xl space-y-5">
      {defaults.id ? <input type="hidden" name="id" value={defaults.id} /> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Eigene Mannschaft">
          <Select name="teamId" options={teamOptions} defaultValue={defaults.teamId ? String(defaults.teamId) : ""} />
        </Field>
        <Field label="Gegner"><Input name="opponent" defaultValue={defaults.opponent ?? ""} required /></Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Heim/Auswärts">
          <Select
            name="isHome"
            options={[{ value: "true", label: "Heimspiel" }, { value: "false", label: "Auswärtsspiel" }]}
            defaultValue={defaults.isHome === false ? "false" : "true"}
          />
        </Field>
        <Field label="Anstoß"><Input name="kickoff" type="datetime-local" defaultValue={toDateTimeLocal(kickoff)} /></Field>
        <Field label="Ort"><Input name="location" defaultValue={defaults.location ?? ""} /></Field>
        <Field label="Wettbewerb" hint="z.B. Punktspiel, Pokal"><Input name="competition" defaultValue={defaults.competition ?? ""} /></Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Tore Heim"><Input name="homeGoals" type="number" defaultValue={defaults.homeGoals ?? ""} /></Field>
        <Field label="Tore Gast"><Input name="awayGoals" type="number" defaultValue={defaults.awayGoals ?? ""} /></Field>
        <Field label="Status"><Select name="status" options={MATCH_STATUS} defaultValue={defaults.status ?? "geplant"} /></Field>
      </div>

      <Field label="Vorbericht"><Textarea name="preview" defaultValue={defaults.preview ?? ""} /></Field>
      <Field label="Spielbericht"><Textarea name="report" defaultValue={defaults.report ?? ""} /></Field>

      <div className="flex items-center gap-3">
        <SubmitButton />
        <Link href="/admin/spiele" className="text-sm text-stone-500 hover:underline">Abbrechen</Link>
      </div>
    </form>
  );
}
