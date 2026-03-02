import { RegisterForm } from "@/components/auth/register-form";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-border-subtle/60 bg-bg-surface/60 p-6 shadow-soft/40">
      <div className="mb-6 space-y-2">
        <p className="text-xs uppercase tracking-[0.18em] text-text-secondary">
          Novo membro
        </p>
        <h1 className="text-lg font-semibold text-text-primary">Registrar</h1>
        <p className="text-xs text-text-secondary">
          Crie sua conta para acessar a plataforma.
        </p>
      </div>
      <RegisterForm />
      <p className="mt-4 text-center text-[10px] text-text-secondary">
        Já tem conta?{" "}
        <Link href="/login" className="underline hover:text-brand">
          Entrar
        </Link>
      </p>
    </div>
  );
}
