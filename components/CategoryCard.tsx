import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CategoryCard({ id, name }: { id: string; name: string }) {
  return (
    <Link className="tap-target flex items-center justify-between gap-3 rounded border border-work-line bg-white px-4 py-4 text-lg font-black shadow-panel" href={`/categories/${id}`}>
      <span className="min-w-0 break-words">{name}</span>
      <ArrowRight className="shrink-0" size={20} />
    </Link>
  );
}
