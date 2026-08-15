import { AppShell } from "@/components/AppShell";
import { CategoryCard } from "@/components/CategoryCard";
import { ContentCard } from "@/components/ContentCard";
import { SearchBar } from "@/components/SearchBar";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const user = await requireUser();
  const [categories, contents, progressCount, totalCount] = await Promise.all([
    prisma.category.findMany({ where: { parentId: null }, orderBy: { name: "asc" } }),
    prisma.contentItem.findMany({
      where: { status: "PUBLISHED" },
      include: { translations: true, media: true },
      take: 6,
      orderBy: { createdAt: "desc" }
    }),
    prisma.userContentProgress.count({ where: { userId: user.id, status: "LEARNED" } }),
    prisma.contentItem.count({ where: { status: "PUBLISHED" } })
  ]);

  return (
    <AppShell user={user}>
      <div className="grid gap-6">
        <section className="rounded border border-work-line bg-white p-5 shadow-panel">
          <p className="text-lg font-bold text-work-steel">Ciao {user.name}</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-work-ink">Cosa vuoi imparare?</h1>
          <div className="mt-5">
            <SearchBar />
          </div>
        </section>

        <section>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard id={category.id} key={category.id} name={category.name} />
            ))}
          </div>
        </section>

        <section className="rounded border border-work-line bg-white p-5 shadow-panel">
          <p className="text-sm font-black uppercase text-work-green">Continua ad imparare</p>
          <div className="mt-2 flex items-end justify-between gap-4">
            <h2 className="text-3xl font-black text-work-ink">
              {progressCount} / {totalCount} parole
            </h2>
            <div className="h-3 flex-1 overflow-hidden rounded bg-slate-200">
              <div className="h-full bg-work-green" style={{ width: `${totalCount ? (progressCount / totalCount) * 100 : 0}%` }} />
            </div>
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-lg font-black uppercase text-work-ink">Schede consigliate</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {contents.map((item) => (
              <ContentCard item={item} key={item.id} />
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
