import { cache } from "react";
import type { Club } from "@prisma/client";
import { prisma } from "@/lib/db";

export type ClubData = Club;

// Standardwerte, falls die Datenbank (noch) nicht erreichbar ist – z.B. während des Vercel-Builds.
const DEFAULT_CLUB: Club = {
  id: 1,
  name: "Mein Sportverein",
  shortName: "MSV",
  foundedYear: null,
  logoUrl: null,
  primaryColor: "#15803d",
  secondaryColor: "#052e16",
  street: null,
  zip: null,
  city: null,
  email: null,
  phone: null,
  instagramUrl: null,
  facebookUrl: null,
  whatsappUrl: null,
  livestreamUrl: null,
  impressum: null,
  datenschutz: null,
  fussballdeKey: null,
  updatedAt: new Date(0),
};

async function loadClub(): Promise<Club> {
  try {
    const club = await prisma.club.findUnique({ where: { id: 1 } });
    if (club) return club;
    return await prisma.club.create({ data: { id: 1 } });
  } catch {
    // Keine DB-Verbindung (z.B. Build ohne Datenbank) -> Standardwerte verwenden
    return DEFAULT_CLUB;
  }
}

export const getClub = cache(loadClub);
