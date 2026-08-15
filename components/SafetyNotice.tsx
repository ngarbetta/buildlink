import { TriangleAlert } from "lucide-react";

export function SafetyNotice({ note }: { note?: string | null }) {
  if (!note) return null;
  return (
    <section className="rounded border border-red-200 bg-red-50 p-4">
      <div className="flex items-start gap-3">
        <TriangleAlert className="mt-1 shrink-0 text-work-red" size={22} />
        <div>
          <h2 className="text-sm font-black uppercase text-work-red">Sicurezza</h2>
          <p className="mt-2 leading-7 text-work-ink">{note}</p>
        </div>
      </div>
    </section>
  );
}
