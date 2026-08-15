import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CategoryCard({ id, name }: { id: string; name: string }) {
  return (
    <Link className="tap-target flex items-center justify-between rounded border border-work-line bg-white px-4 py-4 text-lg font-black shadow-panel" href={`/categories/${id}`}>
      {name}
      <ArrowRight size={20} />
    </Link>
  );
}
