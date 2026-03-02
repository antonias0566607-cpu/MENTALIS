export function MusicPlayer() {
  return (
    <div className="pointer-events-auto fixed bottom-5 right-6 z-40 w-72 rounded-2xl border border-border-subtle/40 bg-bg-secondary/80 px-4 py-3 text-xs text-text-secondary shadow-soft backdrop-blur">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-1 flex-col gap-0.5">
          <span className="text-[10px] uppercase tracking-[0.18em] text-text-secondary/80">
            Player cognitivo
          </span>
          <span className="text-[13px] font-medium text-text-primary">
            Foco Estrutural · Sessão 01
          </span>
        </div>
        <button className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-[11px] font-semibold text-white shadow-soft/60">
          ▶
        </button>
      </div>
    </div>
  );
}

