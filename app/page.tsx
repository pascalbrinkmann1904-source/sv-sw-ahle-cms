import Link from "next/link";

const BRANDS = [
  {
    name: "Brinkmann Media",
    tag: "Medien & Content",
    href: "https://brinkmann-media.de",
    description:
      "Kreative Medienproduktion – von Foto und Grafik über Social Content bis hin zur digitalen Markenkommunikation.",
  },
  {
    name: "Brinkmann Movie",
    tag: "Film & Bewegtbild",
    href: "https://brinkmann-movie.de",
    description:
      "Film- und Videoproduktion mit cinematischem Anspruch – Imagefilme, Werbespots, Events und individuelle Filmprojekte.",
  },
];

const PARTNERS = [
  {
    name: "Headwind Arts",
    href: "https://headwind-arts.de",
    description: "Kreativpartner für Design, Kunst und visuelle Konzepte.",
  },
  {
    name: "All-Inkl",
    href: "https://all-inkl.com",
    description: "Zuverlässiges Hosting und Infrastruktur für unsere Projekte.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-glow relative overflow-hidden border-b border-border/60">
        <div className="mx-auto w-full max-w-6xl px-4 py-24 sm:py-32">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Media &amp; Movie
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Die <span className="text-accent">Brinkmann Group</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Unter dem Dach der Brinkmann Group vereinen sich zwei Marken für
            Medien und Film. Wir erzählen Geschichten in Bild und Bewegtbild –
            professionell, kreativ und aus einer Hand.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/kontakt"
              className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-accent-soft"
            >
              Kontakt aufnehmen
            </Link>
            <Link
              href="/ueber-mich"
              className="rounded-md border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Mehr über mich
            </Link>
          </div>
        </div>
      </section>

      {/* Marken */}
      <section className="mx-auto w-full max-w-6xl px-4 py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Unsere Marken
          </h2>
          <p className="mt-3 text-muted">
            Zwei spezialisierte Bereiche, ein gemeinsamer Anspruch an Qualität.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {BRANDS.map((brand) => (
            <a
              key={brand.href}
              href={brand.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-xl border border-border bg-surface p-8 transition-colors hover:border-accent"
            >
              <span className="text-xs font-medium uppercase tracking-wider text-accent">
                {brand.tag}
              </span>
              <h3 className="mt-3 text-xl font-semibold">{brand.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {brand.description}
              </p>
              <span className="mt-6 text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                Website besuchen →
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Partner */}
      <section className="border-t border-border/60 bg-surface/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-20">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Partner
            </h2>
            <p className="mt-3 text-muted">
              Starke Partner, mit denen wir unsere Projekte umsetzen.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PARTNERS.map((partner) => (
              <a
                key={partner.href}
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-lg font-semibold text-accent">
                  {partner.name.charAt(0)}
                </span>
                <div>
                  <h3 className="font-semibold transition-colors group-hover:text-accent">
                    {partner.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{partner.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
