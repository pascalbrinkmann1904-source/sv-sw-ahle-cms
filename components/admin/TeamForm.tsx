import Link from "next/link";
import { Field, Input, Select } from "@/components/admin/fields";
import SubmitButton from "@/components/admin/SubmitButton";
import { TEAM_CATEGORIES } from "@/lib/constants";

type TeamDefaults = {
  id?: number;
  name?: string;
  slug?: string;
  category?: string;
  league?: string | null;
  sortOrder?: number;
  fussballdeWettbewerb?: string | null;
  fussballdeUrl?: string | null;
};

export default function TeamForm({
  action,
  defaults = {},
}: {
  action: (formData: FormData) => void | Promise<void>;
  defaults?: TeamDefaults;
}) {
  return (
    <form action={action} className="max-w-lg space-y-5">
      {defaults.id ? <input type="hidden" name="id" value={defaults.id} /> : null}
      <Field label="Name" hint="z.B. 1. Herren"><Input name="name" defaultValue={defaults.name ?? ""} required /></Field>
      <Field label="Kategorie"><Select name="category" options={TEAM_CATEGORIES} defaultValue={defaults.category ?? "herren"} /></Field>
      <Field label="Liga"><Input name="league" defaultValue={defaults.league ?? ""} /></Field>
      <Field label="Sortierung" hint="kleinere Zahl = weiter oben"><Input name="sortOrder" type="number" defaultValue={defaults.sortOrder ?? 0} /></Field>

      <div className="space-y-4 rounded-lg border border-stone-200 bg-stone-50 p-4">
        <h3 className="text-sm font-semibold text-[var(--club-secondary)]">fussball.de-Anbindung (optional)</h3>
        <Field
          label="Wettbewerbs-/Staffelnummer"
          hint="z.B. 01L0VQI3TK000001VV0AG813VV2OS741-G – auf fussball.de unter der jeweiligen Staffel. Wenn gesetzt, zeigen Tabelle & Spielplan die Live-Daten von fussball.de."
        >
          <Input name="fussballdeWettbewerb" defaultValue={defaults.fussballdeWettbewerb ?? ""} />
        </Field>
        <Field label="Link zur fussball.de-Team-Seite" hint="Wird auf der Mannschaftsseite verlinkt.">
          <Input name="fussballdeUrl" defaultValue={defaults.fussballdeUrl ?? ""} />
        </Field>
      </div>

      <div className="flex items-center gap-3">
        <SubmitButton />
        <Link href="/admin/mannschaften" className="text-sm text-stone-500 hover:underline">Abbrechen</Link>
      </div>
    </form>
  );
}
