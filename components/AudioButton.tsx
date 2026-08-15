"use client";

import { Volume2 } from "lucide-react";

type AudioButtonProps = {
  text: string;
  label: string;
};

export function AudioButton({ text, label }: AudioButtonProps) {
  function speak() {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "it-IT";
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  }

  return (
    <button
      className="tap-target inline-flex items-center justify-center gap-2 rounded bg-work-ink px-4 py-3 text-sm font-bold text-white"
      onClick={speak}
      type="button"
    >
      <Volume2 size={18} />
      {label}
    </button>
  );
}
