"use client";

import { useEffect, useMemo, useState } from "react";

type UserRow = {
  id: string;
  nickname: string;
  email: string | null;
  role: string;
  xp: number;
  level: number;
  blockedUntil: string | null;
  createdAt: string;
};

export function AdminUsersTable() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/admin/users").catch(() => null);
    if (!res) {
      setError("Falha de rede.");
      setLoading(false);
      return;
    }
    if (!res.ok) {
      setError("Sem permissão.");
      setLoading(false);
      return;
    }
    const data = (await res.json()) as { users: UserRow[] };
    setUsers(data.users);
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, []);

  const sorted = useMemo(() => users, [users]);

  async function block(userId: string, hours: number) {
    await fetch(`/api/admin/users/${userId}/block`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ hours })
    }).catch(() => null);
    await load();
  }

  return (
    <div className="rounded-2xl border border-border-subtle/60 bg-bg-surface/60 shadow-soft/30">
      <div className="flex items-center justify-between border-b border-border-subtle/50 px-5 py-4">
        <p className="text-[11px] uppercase tracking-[0.18em] text-text-secondary">
          Gestão de usuários (RBAC)
        </p>
        <button
          onClick={() => void load()}
          className="rounded-full border border-border-subtle/60 bg-bg-primary/70 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-text-secondary hover:border-brand/50 hover:text-brand transition-colors"
        >
          Recarregar
        </button>
      </div>

      {loading ? (
        <div className="px-5 py-6 text-xs text-text-secondary">Carregando...</div>
      ) : error ? (
        <div className="px-5 py-6 text-xs text-text-secondary">{error}</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-0 text-left text-xs">
            <thead className="bg-bg-secondary/70">
              <tr className="text-[11px] uppercase tracking-[0.18em] text-text-secondary">
                <th className="px-4 py-3 font-normal">ID</th>
                <th className="px-4 py-3 font-normal">Nickname</th>
                <th className="px-4 py-3 font-normal">Cargo</th>
                <th className="px-4 py-3 font-normal">XP</th>
                <th className="px-4 py-3 font-normal">Nível</th>
                <th className="px-4 py-3 font-normal">Bloqueio</th>
                <th className="px-4 py-3 font-normal">Ações</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((u) => (
                <tr
                  key={u.id}
                  className="border-t border-border-subtle/50 bg-bg-primary/30 text-text-secondary"
                >
                  <td className="px-4 py-3">{u.id}</td>
                  <td className="px-4 py-3 font-medium text-text-primary">
                    {u.nickname}
                  </td>
                  <td className="px-4 py-3 text-[11px] uppercase tracking-[0.16em]">
                    {u.role}
                  </td>
                  <td className="px-4 py-3">{u.xp}</td>
                  <td className="px-4 py-3">{u.level}</td>
                  <td className="px-4 py-3">
                    {u.blockedUntil ? (
                      <span className="text-red-300">
                        até {new Date(u.blockedUntil).toLocaleString()}
                      </span>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => void block(u.id, 10)}
                        className="rounded-full border border-border-subtle/60 bg-bg-primary/70 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-text-secondary hover:border-brand/50 hover:text-brand transition-colors"
                      >
                        Bloquear 10h
                      </button>
                      <button
                        onClick={() => void block(u.id, 0)}
                        className="rounded-full border border-border-subtle/60 bg-bg-primary/70 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-text-secondary hover:border-brand/50 hover:text-brand transition-colors"
                      >
                        Desbloquear
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

