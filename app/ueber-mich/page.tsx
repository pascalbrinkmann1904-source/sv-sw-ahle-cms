import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Über mich",
  description:
    "Pascal Brinkmann – Gründer der Brinkmann Group mit den Marken Brinkmann Media und Brinkmann Movie.",
};

const VALUES = [
  {
    title: "Kreativität",
    text: "Jedes Projekt beginnt mit einer Idee. Ich lege Wert auf Konzepte, die im Gedächtnis bleiben.",
  },
  {
    title: "Qualität",
    text: "Von der Vorbereitung bis zur finalen Umsetzung zählt für mich das Ergebnis – im Detail und im Ganzen.",
  },
  {
    title: "Verlässlichkeit",
    text: "Klare Absprachen, transparente Kommunikation und Termine, auf die man sich verlassen kann.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="hero-glow border-b border-border/60">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:py-24">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Über mich
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Hinter der Brinkmann Group
          </h1>
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl px-4 py-16">
        <div className="space-y-6 text-lg leading-relaxed text-muted">
          <p>
            Mein Name ist <span className="text-foreground">Pascal Brinkmann</span>{" "}
            und ich stehe hinter der Brinkmann Group. Was als Leidenschaft für
            Bild und Film begann, ist heute ein Zusammenschluss zweier Marken:{" "}
            <span className="text-foreground">Brinkmann Media</span> für
            kreative Medienproduktion und{" "}
            <span className="text-foreground">Brinkmann Movie</span> für
            professionelle Film- und Videoprojekte.
          </p>
          <p>
            Mein Anspruch ist es, Geschichten sichtbar zu machen – ob als
            Foto, Grafik oder als cinematischer Film. Dabei arbeite ich eng mit
            meinen Kundinnen und Kunden zusammen, um Ideen in Ergebnisse zu
            verwandeln, die überzeugen.
          </p>
          <p>
            Unter dem Dach der Brinkmann Group bündele ich beide Bereiche, damit
            Medien und Film aus einer Hand kommen – abgestimmt, effizient und
            mit einem durchgehenden gestalterischen Faden.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {VALUES.map((value) => (
            <div
              key={value.title}
              className="rounded-xl border border-border bg-surface p-6"
            >
              <h2 className="font-semibold text-accent">{value.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {value.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-xl border border-border bg-surface/50 p-8 text-center">
          <h2 className="text-xl font-semibold">Lust auf ein Projekt?</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Ich freue mich darauf, von deiner Idee zu hören.
          </p>
          <Link
            href="/kontakt"
            className="mt-6 inline-block rounded-md bg-accent px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-accent-soft"
          >
            Kontakt aufnehmen
          </Link>
        </div>
      </section>
    </>
  );
}
