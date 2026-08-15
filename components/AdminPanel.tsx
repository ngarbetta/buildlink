"use client";

import Link from "next/link";
import { Archive, Eye, Plus, Save } from "lucide-react";
import { useState } from "react";

type AdminRow = {
  id: string;
  title: string;
  status: string;
  json: unknown;
};

const emptyContent = {
  type: "OBJECT",
  level: "A1",
  status: "DRAFT",
  category: "Attrezzi",
  pronunciation: "",
  safetyNote: "",
  translations: {
    it: { title: "", description: "", exampleSentence: "" },
    en: { title: "", description: "", exampleSentence: "" },
    ar: { title: "", description: "", exampleSentence: "" }
  },
  professions: [],
  tags: [],
  media: [{ type: "IMAGE", source: "GENERATED", url: "/demo/construction-card.svg" }]
};

export function AdminPanel({ rows }: { rows: AdminRow[] }) {
  const [newJson, setNewJson] = useState(JSON.stringify(emptyContent, null, 2));
  const [message, setMessage] = useState("");

  async function createContent() {
    setMessage("");
    const response = await fetch("/api/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: newJson
    });
    setMessage(response.ok ? "Contenuto creato." : `Errore creazione: ${await response.text()}`);
    if (response.ok) window.location.reload();
  }

  return (
    <div className="grid gap-6">
      {message ? <p className="rounded border border-work-line bg-white p-3 text-sm font-bold">{message}</p> : null}
      <section className="rounded border border-work-line bg-white p-4 shadow-panel">
        <h2 className="text-xl font-black text-work-ink">Nuovo contenuto</h2>
        <textarea
          className="mt-3 min-h-80 w-full rounded border border-work-line bg-slate-50 p-3 font-mono text-sm"
          onChange={(event) => setNewJson(event.target.value)}
          spellCheck={false}
          value={newJson}
        />
        <button className="tap-target mt-3 inline-flex items-center gap-2 rounded bg-work-amber px-4 font-black text-work-ink" onClick={createContent} type="button">
          <Plus size={18} />
          Crea
        </button>
      </section>

      <section className="grid gap-4">
        {rows.map((row) => (
          <AdminEditor key={row.id} row={row} />
        ))}
      </section>
    </div>
  );
}

function AdminEditor({ row }: { row: AdminRow }) {
  const [body, setBody] = useState(JSON.stringify(row.json, null, 2));
  const [status, setStatus] = useState(row.status);

  async function save() {
    const response = await fetch(`/api/content/${row.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body
    });
    setStatus(response.ok ? "Salvato" : "Errore");
  }

  async function archive() {
    const response = await fetch(`/api/content/${row.id}`, { method: "DELETE" });
    setStatus(response.ok ? "ARCHIVED" : "Errore");
  }

  return (
    <article className="rounded border border-work-line bg-white p-4 shadow-panel">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-black text-work-ink">{row.title}</h3>
          <p className="text-sm font-bold text-work-steel">{status}</p>
        </div>
        <div className="grid w-full grid-cols-1 gap-2 sm:w-auto sm:grid-cols-3">
          <Link className="tap-target inline-flex items-center justify-center gap-2 rounded border border-work-line px-3 font-bold" href={`/content/${row.id}`}>
            <Eye size={18} />
            Preview
          </Link>
          <button className="tap-target inline-flex items-center justify-center gap-2 rounded bg-work-green px-3 font-bold text-white" onClick={save} type="button">
            <Save size={18} />
            Salva
          </button>
          <button className="tap-target inline-flex items-center justify-center gap-2 rounded bg-work-red px-3 font-bold text-white" onClick={archive} type="button">
            <Archive size={18} />
            Archivia
          </button>
        </div>
      </div>
      <textarea
        className="mt-3 min-h-72 w-full rounded border border-work-line bg-slate-50 p-3 font-mono text-sm"
        onChange={(event) => setBody(event.target.value)}
        spellCheck={false}
        value={body}
      />
    </article>
  );
}
