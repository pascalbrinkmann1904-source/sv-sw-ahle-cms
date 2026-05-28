"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV = [
  { href: "/", label: "Start" },
  { href: "/news", label: "News" },
  { href: "/mannschaften", label: "Mannschaften" },
  { href: "/spielplan", label: "Spielplan" },
  { href: "/tabelle", label: "Tabelle" },
  { href: "/liveticker", label: "Liveticker" },
  { href: "/sponsoren", label: "Sponsoren" },
];

export default function SiteHeader({
  clubName,
  shortName,
  logoUrl,
}: {
  clubName: string;
  shortName: string;
  logoUrl: string | null;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-[var(--club-primary)] text-white shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt={clubName} className="h-10 w-10 rounded-full bg-white object-contain" />
          ) : (
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-sm font-bold">
              {shortName}
            </span>
          )}
          <span className="text-lg font-bold leading-tight">{clubName}</span>
        </Link>

        <button
          type="button"
          className="rounded p-2 hover:bg-white/10 md:hidden"
          aria-label="Menü"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
          </svg>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded px-3 py-2 text-sm font-medium transition hover:bg-white/15 ${
                isActive(item.href) ? "bg-white/20" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-white/15 px-4 pb-3 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`rounded px-3 py-2 text-sm font-medium hover:bg-white/15 ${
                isActive(item.href) ? "bg-white/20" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
