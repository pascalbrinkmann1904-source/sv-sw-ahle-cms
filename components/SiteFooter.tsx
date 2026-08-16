import Link from "next/link";

const BRANDS = [
  { name: "Brinkmann Media", href: "https://brinkmann-media.de" },
  { name: "Brinkmann Movie", href: "https://brinkmann-movie.de" },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/80 bg-surface/40">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent font-semibold text-background">
              B
            </span>
            <span className="text-lg font-semibold tracking-tight">
              Brinkmann <span className="text-accent">Group</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted">
            Medien und Film aus einer Hand – von der Idee bis zur fertigen
            Produktion.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
            Marken
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {BRANDS.map((b) => (
              <li key={b.href}>
                <a
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground transition-colors hover:text-accent"
                >
                  {b.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
            Navigation
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/" className="text-foreground transition-colors hover:text-accent">
                Startseite
              </Link>
            </li>
            <li>
              <Link href="/ueber-mich" className="text-foreground transition-colors hover:text-accent">
                Über mich
              </Link>
            </li>
            <li>
              <Link href="/kontakt" className="text-foreground transition-colors hover:text-accent">
                Kontakt
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Brinkmann Group. Alle Rechte vorbehalten.</p>
          <p>Brinkmann-Media.de · Brinkmann-Movie.de</p>
        </div>
      </div>
    </footer>
  );
}
