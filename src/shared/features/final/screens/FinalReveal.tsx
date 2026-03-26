import type { Player } from "../../../../entities/player";
import type { GameState } from "../../../../entities/game";
import { gameStore } from "../../../../store/store";
import { checkAns } from "../../../../shared/utils/answerChecker";
type FinalRevealProps = {
  theme: string;
  final: NonNullable<GameState["final"]>;
  finalists: Player[];
  corAns: string;
};
export default function FinalReveal({
  theme,
  final,
  finalists,
  corAns,
}: FinalRevealProps) {
  function getBetById(playerId: string) {
    const found = final.bets.find((b) => b.playerId === playerId);
    if (!found) {
      return null;
    }
    return found.bet;
  }
  function getAnsById(playerId: string) {
    const found = final.answers.find((a) => a.playerId === playerId);
    if (!found) return "";
    return found.answer;
  }
  return (
    <div className="rounded-2xl border border-border bg-panel p-4">
      <div className="mb-2 text-lg font-semibold">Итак...</div>
      <div className="text-sm opacity-subtext">
        Тема:{" "}
        <span className="font-medium text-panel-text !opacity-100">
          {theme}
        </span>
      </div>

      <div className="mt-3 rounded-2xl border border-border bg-subpanel p-3">
        <div className="text-sm opacity-subtext">Правильный ответ:</div>
        <div className="mt-1 text-lg font-semibold">{corAns || "-"}</div>
      </div>

      <div className="mt-4 grid gap-2 md:grid-cols-2">
        {finalists.map((p) => {
          const bet = getBetById(p.id);
          const given = getAnsById(p.id);
          let flag = false;
          if (corAns) {
            flag = checkAns(given, corAns);
          }
          let resultText = "";
          if (flag) {
            resultText = `Верно (+${bet ?? 0})`;
          } else {
            resultText = `Неверно (-${bet ?? 0})`;
          }
          return (
            <div
              key={p.id}
              className="rounded-2xl border border-border bg-subpanel p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="font-medium">{p.name}</div>
                <div className="text-sm opacity-subtext">
                  Ставка:{" "}
                  <span className="font-semibold text-panel-text !opacity-100">
                    {bet ?? "-"}
                  </span>
                </div>
              </div>
              <div className="mt-2 text-sm opacity-subtext">Ответ:</div>
              <div className="mt-1">
                {given ? given : <span className="opacity-subtext">-</span>}
              </div>
              <div className="mt-2 text-sm opacity-subtext">
                Итог:{" "}
                <span
                  className={`font-semibold ${flag ? "text-success" : "text-danger"}`}
                >
                  {resultText}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
          onClick={() => gameStore.finalApplyResults()}
        >
          Далее
        </button>
      </div>
    </div>
  );
}
