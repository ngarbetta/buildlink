"use client";

import { Check, Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function ProgressButtons({
  contentId,
  initialFavourite,
  initialLearned
}: {
  contentId: string;
  initialFavourite: boolean;
  initialLearned: boolean;
}) {
  const [isFavourite, setFavourite] = useState(initialFavourite);
  const [isLearned, setLearned] = useState(initialLearned);
  const router = useRouter();

  async function update(payload: { isFavourite?: boolean; status?: "LEARNED" | "VIEWED" }) {
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contentId, ...payload })
    });
    router.refresh();
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <button
        className="tap-target flex items-center justify-center gap-2 rounded border border-work-line bg-white px-4 py-3 font-black"
        onClick={() => {
          const next = !isFavourite;
          setFavourite(next);
          void update({ isFavourite: next });
        }}
        type="button"
      >
        <Heart fill={isFavourite ? "currentColor" : "none"} size={20} />
        {isFavourite ? "Nei preferiti" : "Preferiti"}
      </button>
      <button
        className="tap-target flex items-center justify-center gap-2 rounded bg-work-green px-4 py-3 font-black text-white"
        onClick={() => {
          setLearned(true);
          void update({ status: "LEARNED" });
        }}
        type="button"
      >
        <Check size={20} />
        {isLearned ? "Imparato" : "Segna come imparato"}
      </button>
    </div>
  );
}
