import { AppShell } from "@/components/AppShell";
import { ContentCard } from "@/components/ContentCard";
import { SearchBar } from "@/components/SearchBar";
import { requireUser } from "@/lib/auth";
import { searchContent } from "@/lib/content";

export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const user = await requireUser();
  const query = searchParams.q ?? "";
  const results = await searchContent(query);

  return (
    <AppShell user={user}>
      <div className="grid gap-5">
        <SearchBar initialQuery={query} />
        <div>
          <h1 className="text-2xl font-black text-work-ink">Risultati ricerca</h1>
          <p className="text-work-steel">{results.length} schede trovate</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((item) => (
            <ContentCard item={item} key={item.id} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
