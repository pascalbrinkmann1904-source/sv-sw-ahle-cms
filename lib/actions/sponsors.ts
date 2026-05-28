"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { str, optStr, int } from "@/lib/form";

function parse(formData: FormData) {
  return {
    name: str(formData, "name") || "Sponsor",
    logoUrl: optStr(formData, "logoUrl"),
    websiteUrl: optStr(formData, "websiteUrl"),
    tier: str(formData, "tier") || "partner",
    sortOrder: int(formData, "sortOrder"),
  };
}

export async function createSponsor(formData: FormData) {
  await requireAuth();
  await prisma.sponsor.create({ data: parse(formData) });
  revalidatePath("/sponsoren");
  redirect("/admin/sponsoren");
}

export async function updateSponsor(formData: FormData) {
  await requireAuth();
  const id = int(formData, "id");
  if (!id) redirect("/admin/sponsoren");
  await prisma.sponsor.update({ where: { id }, data: parse(formData) });
  revalidatePath("/sponsoren");
  redirect("/admin/sponsoren");
}

export async function deleteSponsor(formData: FormData) {
  await requireAuth();
  const id = int(formData, "id");
  if (id) {
    await prisma.sponsor.delete({ where: { id } });
    revalidatePath("/sponsoren");
  }
  revalidatePath("/admin/sponsoren");
}
