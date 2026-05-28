"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { str, optStr, optInt, int } from "@/lib/form";

export async function createPlayer(formData: FormData) {
  await requireAuth();
  const teamId = int(formData, "teamId");
  if (!teamId) return;
  await prisma.player.create({
    data: {
      teamId,
      firstName: str(formData, "firstName") || "Vorname",
      lastName: str(formData, "lastName") || "Nachname",
      position: str(formData, "position") || "feld",
      shirtNumber: optInt(formData, "shirtNumber"),
      photoUrl: optStr(formData, "photoUrl"),
      appearances: int(formData, "appearances"),
      goals: int(formData, "goals"),
      assists: int(formData, "assists"),
      sortOrder: int(formData, "sortOrder"),
    },
  });
  revalidatePath(`/admin/mannschaften/${teamId}`);
  revalidatePath("/mannschaften");
}

export async function deletePlayer(formData: FormData) {
  await requireAuth();
  const id = int(formData, "id");
  if (id) {
    const player = await prisma.player.delete({ where: { id } });
    revalidatePath(`/admin/mannschaften/${player.teamId}`);
    revalidatePath("/mannschaften");
  }
}
