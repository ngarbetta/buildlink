import Image from "next/image";
import type { Media } from "@prisma/client";

export function ContentImage({ media, title }: { media?: Media; title: string }) {
  const src = media?.url ?? "/demo/construction-card.svg";
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded border border-work-line bg-white shadow-panel">
      <Image alt={title} className="object-cover" fill priority sizes="(max-width: 768px) 100vw, 420px" src={src} />
    </div>
  );
}
