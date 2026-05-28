import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { getClub } from "@/lib/club";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const club = await getClub();
  return {
    title: {
      default: club.name,
      template: `%s · ${club.name}`,
    },
    description: `Offizielle Website des ${club.name}. News, Spielplan, Tabelle, Liveticker und Mannschaften.`,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const club = await getClub();
  const themeStyle = {
    ["--club-primary" as string]: club.primaryColor,
    ["--club-secondary" as string]: club.secondaryColor,
  } as React.CSSProperties;

  return (
    <html lang="de" className={`${geistSans.variable} h-full antialiased`} style={themeStyle}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
