import Link from "next/link";
import type { ContentItem, ContentTranslation, Media } from "@prisma/client";
import { ContentImage } from "@/components/ContentImage";
import { translationMap } from "@/lib/content";

type CardItem = ContentItem & {
  translations: ContentTranslation[];
  media: Media[];
};

export function ContentCard({ item }: { item: CardItem }) {
  const translations = translationMap(item.translations);
  const it = translations.IT;
  const en = translations.EN;

  return (
    <Link className="block rounded border border-work-line bg-white p-3 shadow-panel transition hover:-translate-y-0.5" href={`/content/${item.id}`}>
      <ContentImage media={item.media[0]} title={it?.title ?? "Contenuto"} />
      <div className="mt-3">
        <p className="text-xs font-black uppercase text-work-green">{item.type}</p>
        <h3 className="break-words text-xl font-black text-work-ink">{it?.title}</h3>
        <p className="text-sm text-work-steel">{en?.title}</p>
      </div>
    </Link>
  );
}
