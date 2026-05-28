import { requireAuth } from "@/lib/auth";
import { getClub } from "@/lib/club";
import AdminNav from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin" };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAuth();
  const club = await getClub();

  return (
    <div className="flex min-h-screen bg-stone-100">
      <aside className="hidden w-60 shrink-0 flex-col gap-4 border-r border-stone-200 bg-white p-4 md:flex">
        <div>
          <div className="text-xs uppercase tracking-wide text-stone-400">Vereins-CMS</div>
          <div className="font-bold text-[var(--club-secondary)]">{club.name}</div>
        </div>
        <AdminNav />
      </aside>

      <div className="flex-1">
        <div className="border-b border-stone-200 bg-white p-4 md:hidden">
          <div className="font-bold text-[var(--club-secondary)]">{club.name} · Admin</div>
        </div>
        <div className="md:hidden">
          <div className="border-b border-stone-200 bg-white px-4 pb-3">
            <AdminNav />
          </div>
        </div>
        <main className="mx-auto max-w-4xl p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
