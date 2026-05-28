"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { str, int, bool } from "@/lib/form";

function revalidate() {
  revalidatePath("/tabelle");
  revalidatePath("/");
}

export async function addStanding(formData: FormData) {
  await requireAuth();
  const teamId = int(formData, "teamId");
  if (!teamId) return;
  await prisma.standing.create({
    data: {
      teamId,
      position: int(formData, "position"),
      teamName: str(formData, "teamName") || "Verein",
      played: int(formData, "played"),
      won: int(formData, "won"),
      drawn: int(formData, "drawn"),
      lost: int(formData, "lost"),
      goalsFor: int(formData, "goalsFor"),
      goalsAgainst: int(formData, "goalsAgainst"),
      points: int(formData, "points"),
      isOwnClub: bool(formData, "isOwnClub"),
    },
  });
  revalidatePath(`/admin/tabelle/${teamId}`);
  revalidate();
}

export async function updateStanding(formData: FormData) {
  await requireAuth();
  const id = int(formData, "id");
  if (!id) return;
  const row = await prisma.standing.update({
    where: { id },
    data: {
      position: int(formData, "position"),
      teamName: str(formData, "teamName") || "Verein",
      played: int(formData, "played"),
      won: int(formData, "won"),
      drawn: int(formData, "drawn"),
      lost: int(formData, "lost"),
      goalsFor: int(formData, "goalsFor"),
      goalsAgainst: int(formData, "goalsAgainst"),
      points: int(formData, "points"),
      isOwnClub: bool(formData, "isOwnClub"),
    },
  });
  revalidatePath(`/admin/tabelle/${row.teamId}`);
  revalidate();
}

export async function deleteStanding(formData: FormData) {
  await requireAuth();
  const id = int(formData, "id");
  if (!id) return;
  const row = await prisma.standing.delete({ where: { id } });
  revalidatePath(`/admin/tabelle/${row.teamId}`);
  revalidate();
}
