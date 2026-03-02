"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items: { label: string; href: string }[] = [
  { label: "Biblioteca", href: "/" },
  { label: "Provas", href: "/provas" },
  { label: "Ranking", href: "/ranking" },
  { label: "Diário", href: "/diario" },
  { label: "Regras", href: "/regras" },
  { label: "Configurações", href: "/configuracoes" },
  { label: "Admin · Usuários", href: "/admin/users" }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-60 flex-col border-r border-border-subtle/40 bg-[radial-gradient(circle_at_top,_#111827,_#020617)]">
      <div className="flex flex-1 flex-col gap-1 px-3 py-4">
        {items.map((item) => {
          const active =
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(item.href + "/"));
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`group flex items-center justify-between rounded-lg px-3 py-2 text-sm text-text-secondary transition-all ${
                active
                  ? "bg-brand-soft/80 text-text-primary"
                  : "hover:bg-bg-surface/5 hover:text-text-primary"
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-border-subtle/70 group-hover:bg-brand/80" />
                <span className="text-xs font-medium uppercase tracking-[0.16em]">
                  {item.label}
                </span>
              </span>
              {active && (
                <span className="h-9 w-0.5 rounded-full bg-brand shadow-[0_0_18px_rgba(76,110,245,0.7)]" />
              )}
            </Link>
          );
        })}
      </div>

      <div className="border-t border-border-subtle/40 px-3 py-4 text-xs text-text-secondary/80">
        <div className="flex flex-col gap-1">
          <span className="uppercase tracking-[0.16em]">Estrutura</span>
          <span className="text-[11px]">
            Disciplina cognitiva, sem ruído visual.
          </span>
        </div>
      </div>
    </aside>
  );
}

