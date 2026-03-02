export default function RankingPage() {
  return (
    <div className="space-y-4">
      <header>
        <p className="text-xs uppercase tracking-[0.18em] text-text-secondary">
          Hierarquia
        </p>
        <h1 className="text-lg font-semibold text-text-primary">Ranking</h1>
      </header>
      <div className="rounded-2xl border border-border-subtle/60 bg-bg-surface/60 p-6">
        <p className="text-sm text-text-secondary">
          Posição · Avatar · Nickname · Cargo · Nível · XP · Medalhas
        </p>
        <p className="mt-2 text-xs text-text-secondary/80">Em construção.</p>
      </div>
    </div>
  );
}
