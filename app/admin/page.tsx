import { AdminPanel } from "@/components/AdminPanel";
import { AppShell } from "@/components/AppShell";
import { toImportJson } from "@/lib/admin-content";
import { requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function AdminPage() {
  const user = await requireRole("ADMIN");
  const items = await prisma.contentItem.findMany({
    include: {
      translations: true,
      media: true,
      professions: { include: { profession: true } },
      tags: { include: { tag: true } },
      category: true
    },
    orderBy: { updatedAt: "desc" }
  });

  const rows = items.map((item) => ({
    id: item.id,
    title: item.translations.find((entry) => entry.language === "IT")?.title ?? "Senza titolo",
    status: item.status,
    json: toImportJson(item)
  }));

  return (
    <AppShell user={user}>
      <div className="grid gap-5">
        <section className="rounded border border-work-line bg-white p-5 shadow-panel">
          <p className="text-sm font-black uppercase text-work-green">Admin</p>
          <h1 className="text-3xl font-black text-work-ink">Content Factory</h1>
          <p className="mt-2 text-work-steel">Crea, modifica, archivia e valida contenuti usando lo stesso JSON del bulk import.</p>
        </section>
        <AdminPanel rows={rows} />
      </div>
    </AppShell>
  );
}
