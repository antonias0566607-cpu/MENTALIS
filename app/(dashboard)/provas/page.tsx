export default function ProvasPage() {
  return (
    <div className="space-y-4">
      <header>
        <p className="text-xs uppercase tracking-[0.18em] text-text-secondary">
          Avaliação
        </p>
        <h1 className="text-lg font-semibold text-text-primary">Provas</h1>
      </header>
      <div className="rounded-2xl border border-border-subtle/60 bg-bg-surface/60 p-6">
        <p className="text-sm text-text-secondary">
          Selecione um livro para realizar a prova (5 MCQ + 5 dissertativas).
          Nota &lt; 5 bloqueia por 10h. OWNER ignora bloqueio.
        </p>
        <p className="mt-2 text-xs text-text-secondary/80">Em construção.</p>
      </div>
    </div>
  );
}
