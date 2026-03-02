"use client";

import { useState } from "react";

export function RegisterForm() {
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        nickname,
        email: email.trim() || null,
        password
      })
    }).catch(() => null);

    setLoading(false);

    if (!res) {
      setError("Falha de rede.");
      return;
    }

    if (!res.ok) {
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      if (data?.error === "nickname_or_email_taken") {
        setError("Nickname ou e-mail já em uso.");
        return;
      }
      setError("Dados inválidos. Nickname: letras, números, _ e -.");
      return;
    }

    window.location.href = "/";
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <label className="text-[10px] uppercase tracking-[0.18em] text-text-secondary">
          Nickname
        </label>
        <input
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          className="w-full rounded-xl border border-border-subtle/60 bg-bg-primary/70 px-3 py-2 text-sm text-text-primary outline-none transition-colors focus:border-brand/60"
          autoComplete="username"
        />
      </div>
      <div className="space-y-1.5">
        <label className="text-[10px] uppercase tracking-[0.18em] text-text-secondary">
          E-mail (opcional)
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-border-subtle/60 bg-bg-primary/70 px-3 py-2 text-sm text-text-primary outline-none transition-colors focus:border-brand/60"
          autoComplete="email"
        />
      </div>
      <div className="space-y-1.5">
        <label className="text-[10px] uppercase tracking-[0.18em] text-text-secondary">
          Senha
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-border-subtle/60 bg-bg-primary/70 px-3 py-2 text-sm text-text-primary outline-none transition-colors focus:border-brand/60"
          autoComplete="new-password"
        />
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-text-primary">
          {error}
        </div>
      )}

      <button
        disabled={loading}
        className="w-full rounded-xl bg-brand px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white shadow-soft/60 disabled:opacity-60"
      >
        {loading ? "Registrando..." : "Registrar"}
      </button>
    </form>
  );
}
