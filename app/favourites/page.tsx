import { AppShell } from "@/components/AppShell";
import { ContentCard } from "@/components/ContentCard";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function FavouritesPage() {
  const user = await requireUser();
  const favourites = await prisma.userContentProgress.findMany({
    where: { userId: user.id, isFavourite: true },
    include: { content: { include: { translations: true, media: true } } },
    orderBy: { lastViewedAt: "desc" }
  });

  return (
    <AppShell user={user}>
      <div className="grid gap-5">
        <section className="rounded border border-work-line bg-white p-5 shadow-panel">
          <p className="text-sm font-black uppercase text-work-green">Preferiti</p>
          <h1 className="text-3xl font-black text-work-ink">Schede salvate</h1>
        </section>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {favourites.map((entry) => (
            <ContentCard item={entry.content} key={entry.contentId} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
