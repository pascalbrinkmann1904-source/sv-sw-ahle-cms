"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { str, optStr, optInt, bool } from "@/lib/form";
import { slugify } from "@/lib/format";

async function uniqueSlug(base: string, excludeId?: number): Promise<string> {
  const root = slugify(base) || "beitrag";
  let candidate = root;
  let n = 1;
  while (true) {
    const existing = await prisma.article.findUnique({ where: { slug: candidate } });
    if (!existing || existing.id === excludeId) return candidate;
    candidate = `${root}-${++n}`;
  }
}

function parse(formData: FormData) {
  return {
    title: str(formData, "title") || "Ohne Titel",
    type: str(formData, "type") || "news",
    excerpt: optStr(formData, "excerpt"),
    content: str(formData, "content"),
    imageUrl: optStr(formData, "imageUrl"),
    author: optStr(formData, "author"),
    teamId: optInt(formData, "teamId"),
    matchId: optInt(formData, "matchId"),
    published: bool(formData, "published"),
  };
}

export async function createArticle(formData: FormData) {
  await requireAuth();
  const data = parse(formData);
  const slug = await uniqueSlug(str(formData, "slug") || data.title);
  await prisma.article.create({ data: { ...data, slug } });
  revalidatePath("/news");
  revalidatePath("/");
  redirect("/admin/artikel");
}

export async function updateArticle(formData: FormData) {
  await requireAuth();
  const id = optInt(formData, "id");
  if (!id) redirect("/admin/artikel");
  const data = parse(formData);
  const slug = await uniqueSlug(str(formData, "slug") || data.title, id);
  await prisma.article.update({ where: { id }, data: { ...data, slug } });
  revalidatePath("/news");
  revalidatePath("/");
  redirect("/admin/artikel");
}

export async function deleteArticle(formData: FormData) {
  await requireAuth();
  const id = optInt(formData, "id");
  if (id) {
    await prisma.article.delete({ where: { id } });
    revalidatePath("/news");
    revalidatePath("/");
  }
  revalidatePath("/admin/artikel");
}
