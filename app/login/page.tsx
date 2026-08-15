import Link from "next/link";

export default function LoginPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <main className="min-h-screen bg-[#f5f7f9] px-4 py-8">
      <div className="mx-auto max-w-md rounded border border-work-line bg-white p-5 shadow-panel">
        <div className="mb-6">
          <p className="text-sm font-black uppercase text-work-green">BuildLink</p>
          <h1 className="text-3xl font-black text-work-ink">Accedi</h1>
          <p className="mt-2 text-work-steel">Continua il vocabolario operativo per il lavoro.</p>
        </div>
        {searchParams.error ? <p className="mb-4 rounded bg-red-50 p-3 text-sm font-bold text-work-red">Credenziali non valide.</p> : null}
        <form action="/api/auth/login" className="grid gap-4" method="post">
          <label className="grid gap-2 font-bold">
            Email
            <input className="tap-target rounded border border-work-line px-3" name="email" required type="email" />
          </label>
          <label className="grid gap-2 font-bold">
            Password
            <input className="tap-target rounded border border-work-line px-3" name="password" required type="password" />
          </label>
          <button className="tap-target rounded bg-work-amber font-black text-work-ink" type="submit">
            Accedi
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-work-steel">
          Nuovo utente?{" "}
          <Link className="font-black text-work-ink underline" href="/register">
            Registrati
          </Link>
        </p>
      </div>
    </main>
  );
}
