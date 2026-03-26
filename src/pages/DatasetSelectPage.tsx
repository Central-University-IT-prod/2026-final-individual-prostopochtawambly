import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useGameState, gameStore } from "../store/store";
import { datasetsList } from "../data/datasetManager";
import ErrorState from "../shared/ui/ErrorState";
import { useRouteGuard } from "../shared/routing/useRouteGuard";

export function DatasetSelectPage() {
  const gs = useGameState();
  const navigate = useNavigate();
  const packs = useMemo(() => datasetsList, []);
  const needBreak = useRouteGuard(gs);
  if (!needBreak) {
    return null;
  }
  const flag = gs.players && gs.players.length > 0;
  if (!flag) {
    return <ErrorState />;
  }
  if (!packs || packs.length === 0) {
    return <ErrorState message="Пока что нет ни одного набора вопросов" />;
  }
  return (
    <div className="min-h-screen flex items-center justify-center max-md:px-2 px-4 py-4">
      <div className="w-full max-w-4xl rounded-2xl border border-border bg-panel p-8 shadow-lg">
        <div className="flex items-start justify-between flex-col gap-4">
          <h1 className="text-panel-header text-3xl font-extrabold">
            Выбор набора
          </h1>
          <p className="mt-3 text-panel-text-secondary">
            Выберите набор вопросов и игра начнется
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 max-md:grid-cols-1 gap-4">
          {packs.map((pak) => (
            <div
              key={pak.id}
              className="rounded-2xl border border-border bg-panel p-4"
            >
              <p className="text-panel-header text-2xl font-extrabold">
                Набор: {pak.title.trim()}
              </p>
              <div className="mt-4">
                <div className="text-panel-text-secondary text-sm">
                  Темы 1 раунда:
                </div>
                <ul className="text-panel-text-secondary text-sm mt-2 list-disc space-y-1 pl-5">
                  {(pak.rounds?.round1?.themes ?? []).map(
                    (them: { id: string; title: string }) => (
                      <li key={them.id}>{them.title.trim()}</li>
                    ),
                  )}
                </ul>
              </div>
              <button
                className="mt-6 w-full rounded-xl p-4 text-lg font-semibold bg-btn border-btn-border text-btn-text hover:opacity-90 active:opacity-80"
                onClick={() => {
                  const flag = gameStore.selectDataset(pak.id);
                  if (!flag) {
                    return;
                  }
                  navigate("/game");
                }}
              >
                Выбрать
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
