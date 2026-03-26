import { useNavigate } from "react-router-dom";
import type { Player } from "../../../../entities/player";
import type { GameState } from "../../../../entities/game";
import { gameStore } from "../../../../store/store";
type FinalIntroProps = {
  players: Player[];
  final: NonNullable<GameState["final"]>;
};
export default function FinalIntro({ players, final }: FinalIntroProps) {
  const navigate = useNavigate();
  const sorted = players.slice().sort((a, b) => b.score - a.score);
  return (
    <div className="rounded-2xl border border-border bg-panel p-4">
      <div className="mb-1 text-lg font-semibold">Финал</div>
      <div className="text-sm opacity-subtext">
        Тема финала:{" "}
        <span className="font-medium text-panel-text !opacity-100">
          {final.theme}
        </span>
      </div>
      <div className="mt-4 rounded-2xl border border-border bg-subpanel p-3">
        <div className="mb-2 text-sm font-medium">Участники финала</div>
        <div className="grid gap-2 md:grid-cols-3">
          {sorted.map((p) => {
            const inFinal = final.chosenPlayersId.includes(p.id);
            return (
              <div
                key={p.id}
                className="rounded-2xl border border-border bg-panel p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-medium">{p.name}</div>
                  <div className="text-sm opacity-subtext">{p.score}</div>
                </div>
                <div className="mt-1 text-xs opacity-subtext">
                  {inFinal ? "В финале" : "Не участвует"}
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-3 text-xs opacity-subtext">
          Ставки от <span className="font-semibold">1</span> до{" "}
          <span className="font-semibold">текущего счёта</span>.
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
          onClick={() => gameStore.finalGoToBets()}
        >
          К ставкам
        </button>
        <button
          type="button"
          className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
          onClick={() => navigate("/game")}
        >
          Назад
        </button>
      </div>
    </div>
  );
}
