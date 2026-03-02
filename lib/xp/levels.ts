export type LevelInfo = {
  level: number;
  title: string;
  minXp: number;
  maxXp: number;
};

export const LEVELS: LevelInfo[] = [
  { level: 1, title: "Iniciante Cognitivo", minXp: 0, maxXp: 500 },
  { level: 2, title: "Aprendiz Estratégico", minXp: 500, maxXp: 1500 },
  { level: 3, title: "Analista Mental", minXp: 1500, maxXp: 3500 },
  { level: 4, title: "Estrategista", minXp: 3500, maxXp: 7000 },
  { level: 5, title: "Arquiteto Intelectual", minXp: 7000, maxXp: 15000 },
  { level: 6, title: "Mentor Cognitivo", minXp: 15000, maxXp: 999999999 }
];

export function resolveLevelFromXp(xp: number): LevelInfo {
  return (
    LEVELS.find((l) => xp >= l.minXp && xp < l.maxXp) ??
    LEVELS[LEVELS.length - 1]
  );
}

