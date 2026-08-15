export function ProfessionTags({ names }: { names: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {names.map((name) => (
        <span className="rounded border border-work-line bg-white px-3 py-2 text-sm font-bold text-work-ink" key={name}>
          {name}
        </span>
      ))}
    </div>
  );
}
