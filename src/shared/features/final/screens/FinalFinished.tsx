import { useNavigate } from "react-router-dom";
import type { Player } from "../../../../entities/player";
import { gameStore } from "../../../../store/store";
type FinalFinishedProps = {
    players: Player[];
}
export default function FinalFinished({players}: FinalFinishedProps) {
  const navigate = useNavigate();
  const sorted = players.slice().sort((a, b) => b.score - a.score);
  const winner = sorted[0];
  return (
    <div className="rounded-2xl border border-border bg-panel p-4">
      <div className="mb-2 text-2xl font-semibold text-panel-header">Итоги</div>
      <div className="rounded-2xl border border-border bg-subpanel p-3">
        <div className="text-sm opacity-subtext">Победитель:</div>
        <div className="mt-1 text-xl font-semibold">
          {winner ? `${winner.name} - ${winner.score}` : "-"}
        </div>
      </div>
      <div className="mt-4 grid gap-2 md:grid-cols-3">
        {sorted.map((p) => (
          <div
            key={p.id}
            className="rounded-2xl border border-border bg-subpanel p-3"
          >
            <div className="font-medium text-panel-header">{p.name}</div>
            <div className="text-xl font-semibold">{p.score}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
          onClick={() => {
            gameStore.finishFinal();
            navigate("/results");
          }}
        >
          Результаты
        </button>
      </div>
    </div>
  );
}