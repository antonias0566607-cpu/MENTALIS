import { XpProgress } from "@/components/dashboard/xp-progress";
import { MusicPlayer } from "@/components/dashboard/music-player";

export default function DashboardPage() {
  return (
    <>
      <div className="space-y-6">
        <section className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)]">
          <div className="space-y-4 rounded-2xl border border-border-subtle/60 bg-bg-surface/60 p-5 shadow-soft/40">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-text-secondary">
                  Continuar leitura
                </p>
                <p className="text-base font-semibold text-text-primary">
                  Nenhum livro em andamento
                </p>
              </div>
              <button className="rounded-full bg-brand px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white shadow-soft/70">
                Iniciar sessão
              </button>
            </div>
            <p className="text-xs leading-relaxed text-text-secondary">
              A plataforma MENTALIS estrutura o seu avanço cognitivo em ciclos
              de leitura, provas e reflexão disciplinada. Nada aqui é aleatório.
            </p>
          </div>

          <XpProgress xp={3200} />
        </section>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="space-y-3 rounded-2xl border border-border-subtle/60 bg-bg-surface/60 p-5 shadow-soft/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-text-secondary">
                  Recomendações de IA
                </p>
                <p className="text-sm font-semibold text-text-primary">
                  Curadoria interna MENTALIS
                </p>
              </div>
              <span className="rounded-full bg-brand-soft px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-brand">
                Em breve
              </span>
            </div>
            <p className="text-xs text-text-secondary">
              A IA interna analisará seu histórico de leitura, suas notas em
              provas e seu ritmo de estudo para sugerir trilhas cognitivas
              estruturadas.
            </p>
          </div>

          <div className="space-y-3 rounded-2xl border border-border-subtle/60 bg-bg-surface/60 p-5 shadow-soft/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-text-secondary">
                  Estatísticas gerais
                </p>
                <p className="text-sm font-semibold text-text-primary">
                  Visão disciplinada
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <Stat label="Sessões concluídas" value="0" />
              <Stat label="Provas realizadas" value="0" />
              <Stat label="Medalhas ativas" value="0" />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-border-subtle/60 bg-bg-surface/60 p-5 shadow-soft/30">
          <header className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-text-secondary">
                Ranking disciplinar
              </p>
              <p className="text-sm font-semibold text-text-primary">
                Estrutura hierárquica
              </p>
            </div>
            <span className="text-[10px] uppercase tracking-[0.18em] text-text-secondary">
              Em construção
            </span>
          </header>

          <div className="overflow-hidden rounded-xl border border-border-subtle/60">
            <table className="min-w-full border-separate border-spacing-0 text-left text-xs">
              <thead className="bg-bg-secondary/80">
                <tr className="text-[11px] uppercase tracking-[0.18em] text-text-secondary">
                  <th className="px-4 py-3 font-normal">Posição</th>
                  <th className="px-4 py-3 font-normal">Avatar</th>
                  <th className="px-4 py-3 font-normal">Nickname</th>
                  <th className="px-4 py-3 font-normal">Cargo</th>
                  <th className="px-4 py-3 font-normal">Nível</th>
                  <th className="px-4 py-3 font-normal">XP</th>
                  <th className="px-4 py-3 font-normal">Medalhas</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-border-subtle/60 bg-bg-primary/40 text-xs text-text-secondary">
                  <td className="px-4 py-3">—</td>
                  <td className="px-4 py-3">
                    <div className="h-7 w-7 rounded-full bg-gradient-to-br from-brand to-brand/30" />
                  </td>
                  <td className="px-4 py-3 text-text-primary font-medium">
                    Natan
                  </td>
                  <td className="px-4 py-3 text-[11px] uppercase tracking-[0.16em]">
                    OWNER (oculto)
                  </td>
                  <td className="px-4 py-3">Mentor Cognitivo</td>
                  <td className="px-4 py-3">999.999</td>
                  <td className="px-4 py-3">Fundador Estrutural</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <MusicPlayer />
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border-subtle/60 bg-bg-primary/80 px-3 py-2">
      <p className="text-[10px] uppercase tracking-[0.18em] text-text-secondary">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-text-primary">{value}</p>
    </div>
  );
}
