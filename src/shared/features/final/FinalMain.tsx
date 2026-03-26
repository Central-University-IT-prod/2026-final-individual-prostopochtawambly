import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGameState, gameStore } from "../../../store/store";
import { datasetsById } from "../../../data/datasetManager";
import type { DatasetType } from "../../../data/types";

import ThePage from "./components/ThePage";
import FinalIntro from "./screens/FinalIntro";
import FinalBet from "./screens/FinalBet";
import FinalAnswer from "./screens/FinalAnswer";
import FinalReveal from "./screens/FinalReveal";
import FinalFinished from "./screens/FinalFinished";
export default function FinalMain() {
  const gs = useGameState();
  const navigate = useNavigate();
  const kit = useMemo(() => {
    if (!gs.datasetId) return null;
    return datasetsById[gs.datasetId] as DatasetType | undefined;
  }, [gs.datasetId]);
  const finalQText = kit?.final?.text ?? "";
  const finalCorrect = kit?.final?.answer ?? "";
  const f = gs.final;
  const finalists = useMemo(() => {
    const arr: typeof gs.players = [];
    if (!f) {
      return arr;
    }
    for (const now of f.chosenPlayersId) {
      const p = gs.players.find((x) => x.id === now);
      if (p) {
        arr.push(p);
      }
    }
    return arr;
  }, [f, gs]);
  const currentPlayer = useMemo(() => {
    if (!f) {
      return null;
    }
    const id = f.chosenPlayersId[f.currentPlayerIndex];
    const p = gs.players.find((x) => x.id === id);
    if (!p) {
      return null;
    }
    return p;
  }, [f, gs.players]);
  const currentName = currentPlayer?.name ?? "-";
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    let id: number | null = null;
    if (gs.stage === "round_final" && f && f.step === "answer") {
      id = window.setInterval(() => {
        setNow(Date.now());
        gameStore.syncFinalTimer();
      }, 250);
    }
    return () => {
      if (id != null) {
        window.clearInterval(id);
      }
    };
  }, [gs.stage, f]);
  if (gs.stage !== "round_final" || !f) {
    return (
      <div className="rounded-2xl border border-border bg-panel p-4">
        <div className="mb-2 text-lg font-semibold">Финал</div>
        <div className="opacity-subtext">Финала нет</div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
            onClick={() => navigate("/game")}
          >
            В игру
          </button>
          <button
            type="button"
            className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
            onClick={() => navigate("/results")}
          >
            В результаты
          </button>
        </div>
      </div>
    );
  }
  if (f.step === "intro") {
    return <FinalIntro players={gs.players} final={f} />;
  }
  if (f.step === "ready") {
    return (
      <ThePage
        title="Ставки"
        subtitle={`Игрок: ${currentName}`}
        buttonText="Готов сделать ставку"
        onConfirm={() => gameStore.finalBetReadyConfirm()}
      />
    );
  }
  if (f.step === "bet") {
    return <FinalBet currentPlayer={currentPlayer} />;
  }
  if (f.step === "answer_ready") {
    return (
      <ThePage
        title="Ответы"
        subtitle={`Игрок: ${currentName}`}
        buttonText="Показать вопрос"
        onConfirm={() => gameStore.finalAnswerReadyConfirm()}
      />
    );
  }
  if (f.step === "answer") {
    return (
      <FinalAnswer
        theme={f.theme}
        currentPlayer={currentPlayer}
        timerEndsWhen={f.timerEndsWhen}
        now={now}
        questionText={finalQText}
        correctAnswer={finalCorrect}
        devMode={gs.devMode}
      />
    );
  }
  if (f.step === "reveal") {
    return (
      <FinalReveal
        theme={f.theme}
        final={f}
        finalists={finalists}
        corAns={finalCorrect}
      />
    );
  }
  if (f.step === "finished") {
    return <FinalFinished players={gs.players} />;
  }
  return (
    <div className="rounded-2xl border border-border bg-panel p-4">
      <div className="mb-2 text-lg font-semibold">Финал</div>
      <div className="opacity-subtext">Некоторый шаг финала: {f.step}</div>
      <div className="mt-4">
        <button
          type="button"
          className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
          onClick={() => navigate("/game")}
        >
          В игру
        </button>
      </div>
    </div>
  );
}
