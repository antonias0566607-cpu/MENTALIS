type LevelConfig = {
  level: number;
  title: string;
  minXp: number;
  maxXp: number;
};

const LEVELS: LevelConfig[] = [
  { level: 1, title: "Iniciante Cognitivo", minXp: 0, maxXp: 500 },
  { level: 2, title: "Aprendiz Estratégico", minXp: 500, maxXp: 1500 },
  { level: 3, title: "Analista Mental", minXp: 1500, maxXp: 3500 },
  { level: 4, title: "Estrategista", minXp: 3500, maxXp: 7000 },
  { level: 5, title: "Arquiteto Intelectual", minXp: 7000, maxXp: 15000 },
  { level: 6, title: "Mentor Cognitivo", minXp: 15000, maxXp: 999999 }
];

export function resolveLevel(xp: number): LevelConfig {
  return (
    LEVELS.find((l) => xp >= l.minXp && xp < l.maxXp) ??
    LEVELS[LEVELS.length - 1]
  );
}

export function XpProgress({ xp }: { xp: number }) {
  const level = resolveLevel(xp);
  const range = level.maxXp - level.minXp;
  const current = Math.min(Math.max(xp - level.minXp, 0), range);
  const pct = range === 0 ? 1 : current / range;

  return (
    <div className="space-y-3 rounded-2xl border border-border-subtle/60 bg-bg-surface/60 p-4 shadow-soft/30">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-text-secondary">
            Progresso de XP
          </p>
          <p className="text-sm font-semibold text-text-primary">
            {level.title}
          </p>
        </div>
        <div className="text-right text-xs text-text-secondary">
          <p>
            XP atual:{" "}
            <span className="font-semibold text-text-primary">{xp}</span>
          </p>
          <p>
            Próximo nível:{" "}
            <span className="font-semibold text-text-primary">
              {level.maxXp} XP
            </span>
          </p>
        </div>
      </div>

      <div className="relative h-2.5 overflow-hidden rounded-full bg-bg-secondary">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand to-brand/40 transition-[width] duration-300"
          style={{ width: `${pct * 100}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-text-secondary">
        <span>Nível {level.level}</span>
        <span>
          {current.toFixed(0)} / {range} XP
        </span>
      </div>
    </div>
  );
}

