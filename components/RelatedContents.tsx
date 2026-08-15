import type { ContentItem, ContentTranslation, Media } from "@prisma/client";
import { ContentCard } from "@/components/ContentCard";

type RelatedItem = ContentItem & {
  translations: ContentTranslation[];
  media: Media[];
};

export function RelatedContents({ items }: { items: RelatedItem[] }) {
  if (!items.length) return null;
  return (
    <section>
      <h2 className="mb-3 text-lg font-black uppercase text-work-ink">Parole correlate</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {items.slice(0, 4).map((item) => (
          <ContentCard item={item} key={item.id} />
        ))}
      </div>
    </section>
  );
}
