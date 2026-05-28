import Link from "next/link";
import { Field, Input, Select } from "@/components/admin/fields";
import SubmitButton from "@/components/admin/SubmitButton";
import { SPONSOR_TIERS } from "@/lib/constants";

type SponsorDefaults = {
  id?: number;
  name?: string;
  logoUrl?: string | null;
  websiteUrl?: string | null;
  tier?: string;
  sortOrder?: number;
};

export default function SponsorForm({
  action,
  defaults = {},
}: {
  action: (formData: FormData) => void | Promise<void>;
  defaults?: SponsorDefaults;
}) {
  return (
    <form action={action} className="max-w-lg space-y-5">
      {defaults.id ? <input type="hidden" name="id" value={defaults.id} /> : null}
      <Field label="Name"><Input name="name" defaultValue={defaults.name ?? ""} required /></Field>
      <Field label="Stufe"><Select name="tier" options={SPONSOR_TIERS} defaultValue={defaults.tier ?? "partner"} /></Field>
      <Field label="Logo-URL"><Input name="logoUrl" defaultValue={defaults.logoUrl ?? ""} /></Field>
      <Field label="Website-URL"><Input name="websiteUrl" defaultValue={defaults.websiteUrl ?? ""} /></Field>
      <Field label="Sortierung" hint="kleinere Zahl = weiter oben"><Input name="sortOrder" type="number" defaultValue={defaults.sortOrder ?? 0} /></Field>
      <div className="flex items-center gap-3">
        <SubmitButton />
        <Link href="/admin/sponsoren" className="text-sm text-stone-500 hover:underline">Abbrechen</Link>
      </div>
    </form>
  );
}
