import { LoginForm } from "@/components/auth/login-form";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-border-subtle/60 bg-bg-surface/60 p-6 shadow-soft/40">
      <div className="mb-6 space-y-2">
        <p className="text-xs uppercase tracking-[0.18em] text-text-secondary">
          Acesso restrito
        </p>
        <h1 className="text-lg font-semibold text-text-primary">Entrar</h1>
        <p className="text-xs text-text-secondary">
          Disciplina primeiro. Autentique-se para continuar.
        </p>
      </div>
      <LoginForm />
      <p className="mt-4 text-center text-[10px] text-text-secondary">
        Não tem conta?{" "}
        <Link href="/register" className="underline hover:text-brand">
          Registrar
        </Link>
        {" · "}
        <Link href="/" className="underline hover:text-brand">
          Dashboard
        </Link>
      </p>
    </div>
  );
}
