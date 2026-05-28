import { getClub } from "@/lib/club";
import { updateClub } from "@/lib/actions/club";
import { Field, Input, Textarea } from "@/components/admin/fields";
import SubmitButton from "@/components/admin/SubmitButton";

export const dynamic = "force-dynamic";

export default async function EinstellungenPage() {
  const club = await getClub();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-[var(--club-secondary)]">Vereins-Einstellungen</h1>

      <form action={updateClub} className="space-y-8">
        <section className="space-y-4 rounded-xl border border-stone-200 bg-white p-5">
          <h2 className="font-semibold text-[var(--club-secondary)]">Allgemein</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Vereinsname"><Input name="name" defaultValue={club.name} /></Field>
            <Field label="Kürzel" hint="z.B. SVB"><Input name="shortName" defaultValue={club.shortName} /></Field>
            <Field label="Gegründet"><Input name="foundedYear" type="number" defaultValue={club.foundedYear ?? ""} /></Field>
            <Field label="Logo-URL" hint="Link zu einer Bilddatei"><Input name="logoUrl" defaultValue={club.logoUrl ?? ""} /></Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Primärfarbe">
              <Input name="primaryColor" type="color" defaultValue={club.primaryColor} className="h-10 p-1" />
            </Field>
            <Field label="Sekundärfarbe">
              <Input name="secondaryColor" type="color" defaultValue={club.secondaryColor} className="h-10 p-1" />
            </Field>
          </div>
        </section>

        <section className="space-y-4 rounded-xl border border-stone-200 bg-white p-5">
          <h2 className="font-semibold text-[var(--club-secondary)]">Kontakt</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Straße"><Input name="street" defaultValue={club.street ?? ""} /></Field>
            <Field label="PLZ"><Input name="zip" defaultValue={club.zip ?? ""} /></Field>
            <Field label="Ort"><Input name="city" defaultValue={club.city ?? ""} /></Field>
            <Field label="E-Mail"><Input name="email" type="email" defaultValue={club.email ?? ""} /></Field>
            <Field label="Telefon"><Input name="phone" defaultValue={club.phone ?? ""} /></Field>
          </div>
        </section>

        <section className="space-y-4 rounded-xl border border-stone-200 bg-white p-5">
          <h2 className="font-semibold text-[var(--club-secondary)]">Social Media & Livestream</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Instagram-URL"><Input name="instagramUrl" defaultValue={club.instagramUrl ?? ""} /></Field>
            <Field label="Facebook-URL"><Input name="facebookUrl" defaultValue={club.facebookUrl ?? ""} /></Field>
            <Field label="WhatsApp-URL"><Input name="whatsappUrl" defaultValue={club.whatsappUrl ?? ""} /></Field>
            <Field label="Livestream-URL"><Input name="livestreamUrl" defaultValue={club.livestreamUrl ?? ""} /></Field>
          </div>
        </section>

        <section className="space-y-4 rounded-xl border border-stone-200 bg-white p-5">
          <h2 className="font-semibold text-[var(--club-secondary)]">fussball.de / DFBnet</h2>
          <p className="text-sm text-stone-500">
            Trage hier Deinen persönlichen fussball.de-Widget-Schlüssel ein. Damit zeigen Tabelle und Spielplan die offiziellen
            Live-Daten von fussball.de an (für jede Mannschaft, bei der eine Wettbewerbsnummer hinterlegt ist).
          </p>
          <ol className="list-decimal space-y-1 pl-5 text-sm text-stone-600">
            <li>Auf fussball.de als Fan registrieren und anmelden.</li>
            <li>Staffel der Mannschaft öffnen, „Widget erzeugen" klicken, Deine Domain angeben und Nutzungsbedingungen akzeptieren.</li>
            <li>Den erzeugten Schlüssel (z.B. <code className="rounded bg-stone-100 px-1">01LH5ABBKO000000VS541L4IVTIULV0D</code>) hier eintragen.</li>
            <li>Die Wettbewerbsnummer der Staffel bei der jeweiligen Mannschaft eintragen.</li>
          </ol>
          <Field label="fussball.de-Widget-Schlüssel" hint="Gilt nur für die bei der Erzeugung angegebene Domain.">
            <Input name="fussballdeKey" defaultValue={club.fussballdeKey ?? ""} />
          </Field>
        </section>

        <section className="space-y-4 rounded-xl border border-stone-200 bg-white p-5">
          <h2 className="font-semibold text-[var(--club-secondary)]">Rechtliches</h2>
          <Field label="Impressum"><Textarea name="impressum" defaultValue={club.impressum ?? ""} className="min-h-40" /></Field>
          <Field label="Datenschutzerklärung"><Textarea name="datenschutz" defaultValue={club.datenschutz ?? ""} className="min-h-40" /></Field>
        </section>

        <SubmitButton>Einstellungen speichern</SubmitButton>
      </form>
    </div>
  );
}
