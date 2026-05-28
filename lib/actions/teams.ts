"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { str, optStr, int } from "@/lib/form";
import { slugify } from "@/lib/format";

async function uniqueSlug(base: string, excludeId?: number): Promise<string> {
  const root = slugify(base) || "team";
  let candidate = root;
  let n = 1;
  while (true) {
    const existing = await prisma.team.findUnique({ where: { slug: candidate } });
    if (!existing || existing.id === excludeId) return candidate;
    candidate = `${root}-${++n}`;
  }
}

export async function createTeam(formData: FormData) {
  await requireAuth();
  const name = str(formData, "name") || "Neue Mannschaft";
  const slug = await uniqueSlug(str(formData, "slug") || name);
  await prisma.team.create({
    data: {
      name,
      slug,
      category: str(formData, "category") || "herren",
      league: optStr(formData, "league"),
      sortOrder: int(formData, "sortOrder"),
      fussballdeWettbewerb: optStr(formData, "fussballdeWettbewerb"),
      fussballdeUrl: optStr(formData, "fussballdeUrl"),
    },
  });
  revalidatePath("/mannschaften");
  redirect("/admin/mannschaften");
}

export async function updateTeam(formData: FormData) {
  await requireAuth();
  const id = int(formData, "id");
  if (!id) redirect("/admin/mannschaften");
  const name = str(formData, "name") || "Neue Mannschaft";
  const slug = await uniqueSlug(str(formData, "slug") || name, id);
  await prisma.team.update({
    where: { id },
    data: {
      name,
      slug,
      category: str(formData, "category") || "herren",
      league: optStr(formData, "league"),
      sortOrder: int(formData, "sortOrder"),
      fussballdeWettbewerb: optStr(formData, "fussballdeWettbewerb"),
      fussballdeUrl: optStr(formData, "fussballdeUrl"),
    },
  });
  revalidatePath("/mannschaften");
  revalidatePath("/tabelle");
  revalidatePath("/spielplan");
  redirect("/admin/mannschaften");
}

export async function deleteTeam(formData: FormData) {
  await requireAuth();
  const id = int(formData, "id");
  if (id) {
    await prisma.team.delete({ where: { id } });
    revalidatePath("/mannschaften");
  }
  revalidatePath("/admin/mannschaften");
}
