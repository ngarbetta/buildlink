import Link from "next/link";

export default function RegisterPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <main className="min-h-screen bg-[#f5f7f9] px-4 py-8">
      <div className="mx-auto max-w-md rounded border border-work-line bg-white p-5 shadow-panel">
        <div className="mb-6">
          <p className="text-sm font-black uppercase text-work-green">BuildLink</p>
          <h1 className="text-3xl font-black text-work-ink">Registrazione</h1>
          <p className="mt-2 text-work-steel">Scegli la lingua madre per vedere le traduzioni più utili.</p>
        </div>
        {searchParams.error ? <p className="mb-4 rounded bg-red-50 p-3 text-sm font-bold text-work-red">Controlla i dati inseriti.</p> : null}
        <form action="/api/auth/register" className="grid gap-4" method="post">
          <label className="grid gap-2 font-bold">
            Nome
            <input className="tap-target rounded border border-work-line px-3" name="name" required />
          </label>
          <label className="grid gap-2 font-bold">
            Email
            <input className="tap-target rounded border border-work-line px-3" name="email" required type="email" />
          </label>
          <label className="grid gap-2 font-bold">
            Password
            <input className="tap-target rounded border border-work-line px-3" minLength={8} name="password" required type="password" />
          </label>
          <label className="grid gap-2 font-bold">
            Lingua madre
            <select className="tap-target rounded border border-work-line px-3" name="nativeLanguage">
              <option value="AR">Arabo</option>
              <option value="EN">Inglese</option>
            </select>
          </label>
          <button className="tap-target rounded bg-work-amber font-black text-work-ink" type="submit">
            Crea account
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-work-steel">
          Hai già un account?{" "}
          <Link className="font-black text-work-ink underline" href="/login">
            Accedi
          </Link>
        </p>
      </div>
    </main>
  );
}
