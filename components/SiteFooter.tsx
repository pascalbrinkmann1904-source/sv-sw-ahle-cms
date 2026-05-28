import Link from "next/link";
import type { ClubData } from "@/lib/club";

export default function SiteFooter({ club }: { club: ClubData }) {
  return (
    <footer className="mt-16 bg-[var(--club-secondary)] text-white/90">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <h3 className="mb-2 text-lg font-bold text-white">{club.name}</h3>
          {club.street && <p className="text-sm">{club.street}</p>}
          {(club.zip || club.city) && (
            <p className="text-sm">
              {club.zip} {club.city}
            </p>
          )}
          {club.email && <p className="mt-2 text-sm">{club.email}</p>}
          {club.phone && <p className="text-sm">{club.phone}</p>}
        </div>

        <div>
          <h3 className="mb-2 text-lg font-bold text-white">Links</h3>
          <ul className="space-y-1 text-sm">
            <li><Link href="/news" className="hover:underline">News</Link></li>
            <li><Link href="/spielplan" className="hover:underline">Spielplan</Link></li>
            <li><Link href="/tabelle" className="hover:underline">Tabelle</Link></li>
            <li><Link href="/sponsoren" className="hover:underline">Sponsoren</Link></li>
            <li><Link href="/impressum" className="hover:underline">Impressum</Link></li>
            <li><Link href="/datenschutz" className="hover:underline">Datenschutz</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-2 text-lg font-bold text-white">Folge uns</h3>
          <ul className="space-y-1 text-sm">
            {club.instagramUrl && (
              <li><a href={club.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a></li>
            )}
            {club.facebookUrl && (
              <li><a href={club.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">Facebook</a></li>
            )}
            {club.whatsappUrl && (
              <li><a href={club.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp-Kanal</a></li>
            )}
            {club.livestreamUrl && (
              <li><a href={club.livestreamUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">Livestream</a></li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15 py-4 text-center text-xs text-white/70">
        © {new Date().getFullYear()} {club.name}
        {club.foundedYear ? ` · gegründet ${club.foundedYear}` : ""} · Erstellt mit dem Vereins-CMS
      </div>
    </footer>
  );
}
