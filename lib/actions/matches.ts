"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { str, optStr, optInt, int, bool, date } from "@/lib/form";

function parse(formData: FormData) {
  return {
    teamId: int(formData, "teamId"),
    opponent: str(formData, "opponent") || "Gegner",
    isHome: bool(formData, "isHome"),
    kickoff: date(formData, "kickoff"),
    location: optStr(formData, "location"),
    competition: optStr(formData, "competition"),
    homeGoals: optInt(formData, "homeGoals"),
    awayGoals: optInt(formData, "awayGoals"),
    status: str(formData, "status") || "geplant",
    preview: optStr(formData, "preview"),
    report: optStr(formData, "report"),
  };
}

function revalidate() {
  revalidatePath("/spielplan");
  revalidatePath("/liveticker");
  revalidatePath("/");
}

export async function createMatch(formData: FormData) {
  await requireAuth();
  const data = parse(formData);
  if (!data.teamId) redirect("/admin/spiele");
  await prisma.match.create({ data });
  revalidate();
  redirect("/admin/spiele");
}

export async function updateMatch(formData: FormData) {
  await requireAuth();
  const id = int(formData, "id");
  if (!id) redirect("/admin/spiele");
  const data = parse(formData);
  await prisma.match.update({ where: { id }, data });
  revalidate();
  revalidatePath(`/liveticker/${id}`);
  redirect("/admin/spiele");
}

export async function deleteMatch(formData: FormData) {
  await requireAuth();
  const id = int(formData, "id");
  if (id) {
    await prisma.match.delete({ where: { id } });
    revalidate();
  }
  revalidatePath("/admin/spiele");
}
