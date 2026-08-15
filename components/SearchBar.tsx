"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SearchBar({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  return (
    <form
      className="flex flex-col gap-2 sm:flex-row"
      onSubmit={(event) => {
        event.preventDefault();
        router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      }}
    >
      <label className="relative flex-1">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-work-steel" size={20} />
        <input
          className="tap-target w-full rounded border border-work-line bg-white py-3 pl-12 pr-4 text-base shadow-panel outline-none focus:border-work-amber"
          dir="auto"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cerca: trapano, drill, مِثْقاب"
          value={query}
        />
      </label>
      <button className="tap-target w-full rounded bg-work-amber px-4 font-black text-work-ink sm:w-auto" type="submit">
        Cerca
      </button>
    </form>
  );
}
