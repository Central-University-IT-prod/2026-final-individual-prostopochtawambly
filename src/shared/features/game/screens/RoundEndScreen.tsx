import { useNavigate } from "react-router-dom";
import { useGameState, gameStore } from "../../../../store/store"

export default function RoundEndScreen() {
  const gs = useGameState();
  const navigate = useNavigate();
  const whatWayChoose = () => {
    const flag = gameStore.startFinal();
    if (flag) {
      navigate("/final");
    } else {
      navigate("/results");
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-panel p-4">
      <div className="mb-3 text-lg font-semibold">Конец раунда {gs.round}</div>
      <div className="grid gap-2 md:grid-cols-3">
        {gs.players
          .slice()
          .sort((a, b) => b.score - a.score)
          .map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-border bg-subpanel p-3"
            >
              <div className="font-medium">{p.name}</div>
              <div className="text-2xl font-semibold">{p.score}</div>
            </div>
          ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 rounded-2xl">
        {gs.round === 1 ? (
          <button
            type="button"
            className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
            onClick={() => gameStore.startSecondRound()}
          >
            Начать раунд 2
          </button>
        ) : (
          <button
            type="button"
            className=" border border-border rounded-lg bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
            onClick={whatWayChoose}
          >
            Перейти к финалу
          </button>
        )}
      </div>
    </div>
  );
}
