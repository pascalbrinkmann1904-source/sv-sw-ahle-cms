import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontaktieren Sie die Brinkmann Group – für Projekte in den Bereichen Medien und Film.",
};

const DETAILS = [
  { label: "E-Mail", value: "info@brinkmann-group.de", href: "mailto:info@brinkmann-group.de" },
  { label: "Brinkmann Media", value: "brinkmann-media.de", href: "https://brinkmann-media.de" },
  { label: "Brinkmann Movie", value: "brinkmann-movie.de", href: "https://brinkmann-movie.de" },
];

export default function ContactPage() {
  return (
    <>
      <section className="hero-glow border-b border-border/60">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:py-24">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Kontakt
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Lass uns sprechen
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Ob Medienproduktion oder Film – erzähl mir von deinem Vorhaben. Ich
            melde mich schnellstmöglich bei dir zurück.
          </p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold">Direkt erreichen</h2>
          <ul className="mt-6 space-y-4">
            {DETAILS.map((detail) => (
              <li
                key={detail.label}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-muted">
                  {detail.label}
                </p>
                <a
                  href={detail.href}
                  target={detail.href.startsWith("http") ? "_blank" : undefined}
                  rel={detail.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="mt-1 block text-lg font-medium transition-colors hover:text-accent"
                >
                  {detail.value}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-surface p-8">
          <h2 className="text-xl font-semibold">Nachricht schreiben</h2>
          <p className="mt-2 text-sm text-muted">
            Fülle das Formular aus – es öffnet deine E-Mail-App mit einer
            vorbereiteten Nachricht.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
