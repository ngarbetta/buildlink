import Link from "next/link";
import { BookOpen, Heart, LogOut, ShieldCheck } from "lucide-react";

type AppShellProps = {
  children: React.ReactNode;
  user?: { name: string; role: string } | null;
};

export function AppShell({ children, user }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#f5f7f9]">
      <header className="sticky top-0 z-20 border-b border-work-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="flex min-w-0 items-center gap-2 font-black tracking-tight text-work-ink">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded bg-work-amber text-lg">BL</span>
            <span className="hidden min-w-0 leading-tight min-[380px]:block">
              BuildLink
              <span className="block text-xs font-semibold text-work-steel">Italiano Tecnico</span>
            </span>
          </Link>
          {user ? (
            <nav className="flex shrink-0 items-center gap-1">
              <Link className="grid h-11 w-11 place-items-center rounded border border-work-line bg-white" href="/" title="Vocabolario">
                <BookOpen size={20} />
              </Link>
              <Link className="grid h-11 w-11 place-items-center rounded border border-work-line bg-white" href="/favourites" title="Preferiti">
                <Heart size={20} />
              </Link>
              {user.role === "ADMIN" ? (
                <Link className="grid h-11 w-11 place-items-center rounded border border-work-line bg-white" href="/admin" title="Admin">
                  <ShieldCheck size={20} />
                </Link>
              ) : null}
              <form action="/api/auth/logout" method="post">
                <button className="grid h-11 w-11 place-items-center rounded border border-work-line bg-white" title="Logout" type="submit">
                  <LogOut size={20} />
                </button>
              </form>
            </nav>
          ) : null}
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-5">{children}</main>
    </div>
  );
}
