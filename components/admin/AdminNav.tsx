"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/lib/actions/auth";

const NAV = [
  { href: "/admin", label: "Dashboard", exact: true },
  { href: "/admin/artikel", label: "News & Berichte" },
  { href: "/admin/mannschaften", label: "Mannschaften" },
  { href: "/admin/spiele", label: "Spiele" },
  { href: "/admin/tabelle", label: "Tabellen" },
  { href: "/admin/liveticker", label: "Liveticker" },
  { href: "/admin/sponsoren", label: "Sponsoren" },
  { href: "/admin/einstellungen", label: "Einstellungen" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(href + "/");

  return (
    <nav className="flex flex-col gap-1">
      {NAV.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
            isActive(item.href, item.exact)
              ? "bg-[var(--club-primary)] text-white"
              : "text-stone-700 hover:bg-stone-200"
          }`}
        >
          {item.label}
        </Link>
      ))}

      <hr className="my-3 border-stone-200" />

      <Link href="/" target="_blank" className="rounded-lg px-3 py-2 text-sm text-stone-600 hover:bg-stone-200">
        Website ansehen ↗
      </Link>
      <form action={logout}>
        <button type="submit" className="w-full rounded-lg px-3 py-2 text-left text-sm text-stone-600 hover:bg-stone-200">
          Abmelden
        </button>
      </form>
    </nav>
  );
}
