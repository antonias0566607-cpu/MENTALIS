"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type User = {
  id: string;
  nickname: string;
  role: string;
  xp: number;
  level: number;
};

export function TopBarUser() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data: { user: User | null }) => setUser(data.user))
      .catch(() => setUser(null));
  }, []);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  }

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/login"
          className="rounded-full border border-border-subtle/60 bg-bg-primary/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-text-secondary hover:border-brand/50 hover:text-brand transition-colors"
        >
          Entrar
        </Link>
        <Link
          href="/register"
          className="rounded-full bg-brand px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white"
        >
          Registrar
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-3 rounded-full border border-border-subtle/60 bg-bg-primary/80 px-3 py-1.5">
        <div className="h-7 w-7 rounded-full bg-gradient-to-br from-brand to-brand/30" />
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-text-primary">
            {user.nickname}
          </span>
          <span className="text-[10px] uppercase tracking-[0.18em] text-text-secondary">
            Nível {user.level} · {user.xp} XP
          </span>
        </div>
      </div>
      <button
        onClick={() => void logout()}
        className="rounded-full border border-border-subtle/60 bg-bg-primary/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-text-secondary hover:border-red-500/40 hover:text-red-400 transition-colors"
      >
        Sair
      </button>
    </div>
  );
}
