import { useEffect, useState } from "react";
import { useGameState, gameStore } from "../../../store/store";
import { coolPrettier } from "../../utils/keyChecker";

function saving(v: string) {
  const n = Number(v);
  if (!Number.isFinite(n)) return null;
  return Math.floor(n);
}

export default function PlayersBar() {
  const gs = useGameState();
  const chooser = gs.players.find((p) => p.id === gs.whoChooseId);

  const [scores, setScores] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!gs.devMode) return;
    const next: Record<string, string> = {};
    for (const p of gs.players) {
      next[p.id] = String(p.score);
    }
    setScores(next); //Пусть оно само исправится((
  }, [gs.devMode, gs.players]);
  function setScore(playerId: string, raw: string) {
    setScores((s) => ({ ...s, [playerId]: raw }));
    const n = saving(raw);
    if (n == null) {
      return;
    }
    gameStore.devSetScore(playerId, n);
  }
  function addScore(playerId: string, adding: number) {
    const p = gs.players.find((pl) => pl.id === playerId);
    if (!p) {
      return;
    }
    const next = p.score + adding;
    gameStore.devSetScore(playerId, next);
    setScores((s) => ({ ...s, [playerId]: String(next) }));
  }
  return (
    <div className="rounded-2xl border border-border bg-panel px-4 py-3">
      <div className="mb-2 text-sm opacity-subtext">
        Сейчас выбирает:{" "}
        <span className="font-medium !text-panel-text !opacity-100">
          {chooser?.name ?? "-"}
        </span>
      </div>
      <div className="grid gap-2 md:grid-cols-3">
        {gs.players.map((p) => (
          <div
            key={p.id}
            className="rounded-2xl border border-border bg-subpanel px-3 py-2"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="font-medium text-panel-header">{p.name}</div>
              <div className="text-sm opacity-subtext">
                Клавиша: {coolPrettier(p.key) ?? "-"}
              </div>
            </div>
            {!gs.devMode ? (
              <div className="mt-1 text-xl font-semibold">{p.score}</div>
            ) : (
              <div className="mt-2">
                <div className="text-xs opacity-subtext">Счет (dev)</div>

                <div className="mt-1 flex items-center gap-2">
                  <input
                    type="number"
                    inputMode="numeric"
                    value={scores[p.id] ?? String(p.score)}
                    onChange={(e) => setScore(p.id, e.target.value)}
                    className="w-28 rounded-xl border border-border bg-transparent px-3 py-2 outline-none"
                  />
                  <button
                    type="button"
                    className="rounded-xl border border-border bg-sub-btn px-2 py-2 text-xs hover:bg-sub-btn-hover"
                    onClick={() => addScore(p.id, -100)}
                  >
                    -100
                  </button>
                  <button
                    type="button"
                    className="rounded-xl border border-border bg-sub-btn px-2 py-2 text-xs hover:bg-sub-btn-hover"
                    onClick={() => addScore(p.id, 100)}
                  >
                    +100
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
