"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { optStr, str } from "@/lib/form";

export async function updateClub(formData: FormData) {
  await requireAuth();

  const foundedRaw = str(formData, "foundedYear");
  const data = {
    name: str(formData, "name") || "Mein Sportverein",
    shortName: str(formData, "shortName") || "MSV",
    foundedYear: foundedRaw ? parseInt(foundedRaw, 10) || null : null,
    logoUrl: optStr(formData, "logoUrl"),
    primaryColor: str(formData, "primaryColor") || "#15803d",
    secondaryColor: str(formData, "secondaryColor") || "#052e16",
    street: optStr(formData, "street"),
    zip: optStr(formData, "zip"),
    city: optStr(formData, "city"),
    email: optStr(formData, "email"),
    phone: optStr(formData, "phone"),
    instagramUrl: optStr(formData, "instagramUrl"),
    facebookUrl: optStr(formData, "facebookUrl"),
    whatsappUrl: optStr(formData, "whatsappUrl"),
    livestreamUrl: optStr(formData, "livestreamUrl"),
    impressum: optStr(formData, "impressum"),
    datenschutz: optStr(formData, "datenschutz"),
    fussballdeKey: optStr(formData, "fussballdeKey"),
  };

  await prisma.club.upsert({
    where: { id: 1 },
    update: data,
    create: { id: 1, ...data },
  });

  revalidatePath("/", "layout");
}
