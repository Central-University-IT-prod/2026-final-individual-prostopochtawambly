import { useEffect, useRef, useState } from "react";
import type { Player } from "../../../../entities/player";
import { gameStore } from "../../../../store/store";

function whatTimeLeft(timerEndsWhen: number, now: number) {
  return Math.max(0, Math.ceil((timerEndsWhen - now) / 1000));
}
type FinalAnswerProps = {
  theme: string;
  currentPlayer: Player | null;
  timerEndsWhen: number;
  now: number;
  questionText: string;
  correctAnswer: string;
  devMode: boolean;
};
export default function FinalAnswer({
  theme,
  currentPlayer,
  timerEndsWhen,
  now,
  questionText,
  correctAnswer,
  devMode,
}: FinalAnswerProps) {
  const curName = currentPlayer?.name ?? "-";
  const left = whatTimeLeft(timerEndsWhen, now);
  const [ans, setAns] = useState("");
  const ansRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    const id = window.setTimeout(() => ansRef.current?.focus(), 0);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="rounded-2xl border border-border bg-panel p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="text-lg font-semibold">Финальный вопрос</div>
        <div className="rounded-xl border border-border bg-sub-btn p-2 text-sm">
          Время: <span className="font-semibold">{left}</span>
        </div>
      </div>
      <div className="text-sm opacity-subtext">
        Тема:{" "}
        <span className="font-medium text-panel-text !opacity-100">
          {theme}
        </span>
      </div>
      <div className="mt-2 text-sm opacity-subtext">
        Отвечает:{" "}
        <span className="font-medium text-panel-text !opacity-100">
          {curName}
        </span>
      </div>
      <div className="mt-4 text-lg">
        {questionText ? (
          questionText
        ) : (
          <span className="opacity-subtext">
            Финальный вопрос не найден
          </span>
        )}
      </div>

      {devMode && correctAnswer && (
        <div className="mt-2 text-sm opacity-subtext">
          Ответ (dev):{" "}
          <span className="font-medium text-panel-text !opacity-100">
            {correctAnswer}
          </span>
        </div>
      )}

      <div className="mt-4 rounded-2xl border border-border bg-subpanel p-3">
        <div className="text-sm opacity-subtext">Введите ответ:</div>

        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            ref={ansRef}
            value={ans}
            onChange={(e) => setAns(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                gameStore.finalSendAnswer(ans);
                setAns("");
              }
            }}
            className="flex-1 rounded-2xl border border-border bg-transparent px-3 py-2 outline-none"
            placeholder="Ответ..."
            autoComplete="off"
          />
          <button
            type="button"
            onClick={() => {
              gameStore.finalSendAnswer(ans);
              setAns("");
            }}
            className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
          >
            Ответить
          </button>
        </div>

        <div className="mt-2 text-xs opacity-subtext">
          Если время закончится - ответ будет пустым
        </div>
      </div>
    </div>
  );
}
