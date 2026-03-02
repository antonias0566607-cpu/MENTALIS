import Link from "next/link";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { TopBarUser } from "@/components/layout/topbar-user";

export function TopBar() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border-subtle/40 bg-bg-secondary px-6">
      <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft text-sm font-semibold tracking-[0.16em] text-brand">
          M
        </div>
        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-[0.18em] text-text-secondary">
            Plataforma Cognitiva
          </span>
          <span className="text-sm font-semibold text-text-primary">
            MENTALIS
          </span>
        </div>
      </Link>

      <div className="flex flex-1 items-center justify-center px-8">
        <div className="flex w-full max-w-xl items-center gap-2 rounded-xl border border-border-subtle/60 bg-bg-primary/80 px-3 py-1.5 text-sm text-text-secondary shadow-soft/20">
          <span className="text-xs uppercase tracking-[0.16em] text-text-secondary/70">
            Busca disciplinada
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <button className="rounded-full border border-border-subtle/60 bg-bg-primary/80 px-3 py-1 text-xs uppercase tracking-[0.16em] text-text-secondary hover:border-brand/40 hover:text-brand transition-colors">
          Chat
        </button>
        <button className="rounded-full border border-border-subtle/60 bg-bg-primary/80 px-3 py-1 text-xs uppercase tracking-[0.16em] text-text-secondary hover:border-brand/40 hover:text-brand transition-colors">
          Música
        </button>
        <div className="h-7 w-px bg-border-subtle/40" />
        <TopBarUser />
      </div>
    </header>
  );
}

