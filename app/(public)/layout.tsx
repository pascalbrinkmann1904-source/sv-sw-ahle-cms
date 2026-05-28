import Script from "next/script";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { getClub } from "@/lib/club";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const club = await getClub();
  return (
    <>
      {club.fussballdeKey && (
        <Script
          src={`https://www.fussball.de/export.widget.js/-/schluessel/${club.fussballdeKey}`}
          strategy="afterInteractive"
        />
      )}
      <SiteHeader clubName={club.name} shortName={club.shortName} logoUrl={club.logoUrl} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
      <SiteFooter club={club} />
    </>
  );
}
