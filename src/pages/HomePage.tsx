import { useNavigate } from "react-router-dom";
import { useGameState, gameStore } from "../store/store";
import SimpleCounter from "../shared/ui/SimpleCounter";
import { useRouteGuard } from "../shared/routing/useRouteGuard";
export function HomePage() {
  const navigate = useNavigate();
  const gs = useGameState();
  const needBreak = useRouteGuard(gs);
  if (!needBreak) {
    return null;
  }
  return (
    <div className="flex items-center justify-center px-6 max-md:px-2 min-h-screen">
      <div className="w-full rounded-2xl border border-border bg-panel p-10 shadow-lg max-w-xl">
        <h1 className="text-panel-header max-md:text-3xl text-4xl font-extrabold">
          СВОЯ ИГРА
        </h1>
        <p className="mt-4 text-panel-text text-base max-md:text-sm">
          Игра с ответами на вопросы для {gs.playerCount} игроков
        </p>
        <SimpleCounter
          value={gs.playerCount}
          onChange={(value) => gameStore.setPlayerCnt(value)}
        />
        <button
          onClick={() => {
            gameStore.setStage("start_names");
            navigate("/start");
          }}
          className="mt-8 w-full rounded-xl border border-btn-border bg-btn px-6 py-4 font-semibold text-btn-text text-lg hover:opacity-95 active:opacity-90 transition"
        >
          Начать игру
        </button>
      </div>
    </div>
  );
}
