import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { ContentCard } from "@/components/ContentCard";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function CategoryPage({ params }: { params: { id: string } }) {
  const user = await requireUser();
  const category = await prisma.category.findUnique({
    where: { id: params.id },
    include: {
      children: true,
      content: {
        where: { status: "PUBLISHED" },
        include: { translations: true, media: true }
      }
    }
  });
  if (!category) notFound();

  return (
    <AppShell user={user}>
      <div className="grid gap-5">
        <section className="rounded border border-work-line bg-white p-5 shadow-panel">
          <p className="text-sm font-black uppercase text-work-green">Categoria</p>
          <h1 className="text-3xl font-black text-work-ink">{category.name}</h1>
        </section>
        {category.children.length ? (
          <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {category.children.map((child) => (
              <a className="rounded border border-work-line bg-white p-4 font-black shadow-panel" href={`/categories/${child.id}`} key={child.id}>
                {child.name}
              </a>
            ))}
          </section>
        ) : null}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {category.content.map((item) => (
            <ContentCard item={item} key={item.id} />
          ))}
        </section>
      </div>
    </AppShell>
  );
}
