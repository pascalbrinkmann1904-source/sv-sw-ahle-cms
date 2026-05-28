import Link from "next/link";
import { Field, Input, Textarea, Select } from "@/components/admin/fields";
import SubmitButton from "@/components/admin/SubmitButton";
import { ARTICLE_TYPES } from "@/lib/constants";

type ArticleDefaults = {
  id?: number;
  title?: string;
  slug?: string;
  type?: string;
  excerpt?: string | null;
  content?: string;
  imageUrl?: string | null;
  author?: string | null;
  teamId?: number | null;
  matchId?: number | null;
  published?: boolean;
};

export default function ArticleForm({
  action,
  defaults = {},
  teams,
  matches,
}: {
  action: (formData: FormData) => void | Promise<void>;
  defaults?: ArticleDefaults;
  teams: { id: number; name: string }[];
  matches: { id: number; label: string }[];
}) {
  const teamOptions = [{ value: "", label: "— keine —" }, ...teams.map((t) => ({ value: String(t.id), label: t.name }))];
  const matchOptions = [{ value: "", label: "— kein Spiel —" }, ...matches.map((m) => ({ value: String(m.id), label: m.label }))];

  return (
    <form action={action} className="space-y-5">
      {defaults.id ? <input type="hidden" name="id" value={defaults.id} /> : null}

      <Field label="Titel"><Input name="title" defaultValue={defaults.title ?? ""} required /></Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Typ"><Select name="type" options={ARTICLE_TYPES} defaultValue={defaults.type ?? "news"} /></Field>
        <Field label="Autor"><Input name="author" defaultValue={defaults.author ?? ""} /></Field>
      </div>

      <Field label="Kurzbeschreibung" hint="Wird in der Übersicht angezeigt">
        <Textarea name="excerpt" defaultValue={defaults.excerpt ?? ""} className="min-h-20" />
      </Field>

      <Field label="Inhalt"><Textarea name="content" defaultValue={defaults.content ?? ""} className="min-h-60" /></Field>

      <Field label="Bild-URL"><Input name="imageUrl" defaultValue={defaults.imageUrl ?? ""} /></Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Mannschaft (optional)">
          <Select name="teamId" options={teamOptions} defaultValue={defaults.teamId ? String(defaults.teamId) : ""} />
        </Field>
        <Field label="Spiel verknüpfen (optional)">
          <Select name="matchId" options={matchOptions} defaultValue={defaults.matchId ? String(defaults.matchId) : ""} />
        </Field>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="published" defaultChecked={defaults.published ?? true} className="h-4 w-4" />
        Veröffentlicht
      </label>

      <div className="flex items-center gap-3">
        <SubmitButton />
        <Link href="/admin/artikel" className="text-sm text-stone-500 hover:underline">Abbrechen</Link>
      </div>
    </form>
  );
}
