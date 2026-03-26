import { useMemo, useRef, useState, useEffect } from "react";
import { useGameState, gameStore } from "../../../../store/store";
import { datasetsById } from "../../../../data/datasetManager";
import type { DatasetType } from "../../../../data/types";
import { useInterval } from "../hooks/useInterval";
import { useQuestionHotkeys } from "../hooks/useQuestionHotkey";
import { getRoundKey } from "../../../../store/store";
import { useSound } from "../../../../shared/sound/useSound";
import { happyBurst, sadRain } from "../utils/feedbackAnimation";
import { useVoice } from "../../../../shared/hooks/useVoice";
import { Mic, Speech } from "lucide-react";
function whatTimeLeft(timerEndsWhen: number, now: number) {
  return Math.max(0, Math.ceil((timerEndsWhen - now) / 1000));
}

function findQuestion(kit: DatasetType, round: 1 | 2, questionId: string) {
  const roundKey = getRoundKey(round);
  const themes = kit.rounds?.[roundKey]?.themes || [];
  for (const now of themes) {
    for (const q of now.questions) {
      if (q.id === questionId) {
        return { themeTitle: now.title, q };
      }
    }
  }
  return null;
}

export default function QuestionScreen() {
  const gs = useGameState();
  const [ans, setAns] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { play, unlock } = useSound({ enabled: true, volume: 0.9 });
  const { listening, startListening, speak } = useVoice("ru-RU");
  const pendingSfxRef = useRef<{ playerId: string; prevScore: number } | null>(
    null,
  );
  useEffect(() => {
    const pending = pendingSfxRef.current;
    if (!pending) {
      return;
    }
    const pNow = gs.players.find((p) => p.id === pending.playerId);
    if (!pNow) {
      pendingSfxRef.current = null;
      return;
    }
    const delta = pNow.score - pending.prevScore;
    if (delta > 0) {
      void play("correct");
      gameStore.feedback("happy");
      pendingSfxRef.current = null;
    } else if (delta < 0) {
      void play("wrong");
      gameStore.feedback("sad");
      pendingSfxRef.current = null;
    }
  }, [gs.players, play]);
  useEffect(() => {
    if (gs.stage !== "question" || !gs.active) {
      pendingSfxRef.current = null;
    }
  }, [gs.stage, gs.active]);

  const kit = useMemo(() => {
    if (!gs.datasetId) return null;
    return datasetsById[gs.datasetId] as DatasetType | undefined;
  }, [gs.datasetId]);

  const qInfo = useMemo(() => {
    if (!kit || !gs.active) {
      return null;
    }
    return findQuestion(kit, gs.round, gs.active.questionId);
  }, [kit, gs.round, gs.active]);
  const capturedId = (gs.active as typeof gs.active)?.capturedFrom ?? null;
  const capturedPlayer = gs.players.find((p) => p.id === capturedId);

  const [now, setNow] = useState(() => Date.now());
  useInterval(
    () => {
      setNow(Date.now());
      gameStore.syncAllTimers();
    },
    gs.stage === "question" ? 250 : null,
  );
  useQuestionHotkeys(gs, "question");

  useEffect(() => {
    if (gs.stage !== "question") {
      return;
    }
    if (!capturedId) {
      return;
    }
    inputRef.current?.focus();
  }, [gs.stage, capturedId]);

  const sendAns = () => {
    void unlock();
    if (!capturedId) return;
    const pBefore = gs.players.find((x) => x.id === capturedId);
    const prevScore = pBefore?.score ?? 0;
    gameStore.sendAnswer(ans);
    setAns("");
    window.setTimeout(() => {
      const pAfter = gameStore.getState
        ? (gameStore as any)
            .getState()
            .players?.find((p: any) => p.id === capturedId)
        : null;
      const nextScore = pAfter?.score;
      if (typeof nextScore !== "number") return;

      const delta = nextScore - prevScore;

      if (delta > 0) {
        void play("correct");
        happyBurst();
      } else if (delta < 0) {
        void play("wrong");
        sadRain();
      }
    }, 30);
  };

  if (!gs.active) {
    return (
      <div className="rounded-2xl border border-border bg-panel p-4">
        <div className="mb-3 text-lg font-semibold">Вопрос</div>
        <div className="opacity-subtext">Нет активного вопроса</div>
      </div>
    );
  }

  const left = whatTimeLeft(gs.active.timerEndsWhen, now);

  return (
    <div className="rounded-2xl border border-border bg-panel p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="text-lg font-semibold">
          Вопрос за {gs.active.startPrice}
        </div>
        <div className="rounded-xl border border-border bg-sub-btn p-2 text-sm">
          Таймер: <span className="font-semibold">{left}</span>
        </div>
      </div>

      <div className="text-sm opacity-subtext">
        Тема:{" "}
        <span className="font-medium text-panel-text !opacity-100">
          {gs.active.theme}
        </span>
      </div>

      <div className="mt-4 flex items-start gap-3">
        <div className="flex-1 text-lg">
          {qInfo?.q.text ?? (
            <span className="opacity-subtext">Вопрос не найден в датасете</span>
          )}
        </div>

        {qInfo?.q.text && (
          <button
            onClick={() => qInfo?.q.text && speak(qInfo.q.text)}
            className="p-2 rounded-xl border border-border bg-sub-btn hover:bg-sub-btn-hover"
          >
            <Speech size={20} />
          </button>
        )}
      </div>

      {gs.devMode && qInfo?.q.answer && (
        <div className="mt-2 text-sm opacity-subtext">
          Ответ (dev):{" "}
          <span className="font-medium text-panel-text !opacity-100">
            {qInfo.q.answer}
          </span>
        </div>
      )}

      <div className="mt-4 rounded-2xl border border-border bg-subpanel p-3">
        <div className="text-sm opacity-subtext">
          Кто отвечает:{" "}
          <span className="font-medium text-panel-text !opacity-100">
            {capturedPlayer?.name ?? "- (нажмите клавишу игрока)"}
          </span>
        </div>

        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            id="answer-input"
            name="answer"
            autoComplete="off"
            ref={inputRef}
            value={ans}
            onChange={(e) => setAns(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendAns();
            }}
            className="flex-1 rounded-2xl border border-border bg-transparent px-3 py-2 outline-none"
            placeholder="Введите ответ..."
            disabled={!capturedId}
          />
          <button
            type="button"
            disabled={!capturedId}
            onClick={sendAns}
            className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover disabled:opacity-disabled disabled:cursor-not-allowed"
          >
            Ответить
          </button>
          <button
            onClick={() => startListening((text) => setAns(text))}
            className={`rounded-2xl border border-border px-3 py-2 ${
              listening
                ? "bg-danger text-white"
                : "bg-sub-btn hover:bg-sub-btn-hover"
            }`}
          >
            <Mic size={20} />
          </button>
        </div>

        <div className="mt-2 text-xs opacity-text">
          Попытались: {gs.active.attemptedBy.length}/{gs.players.length}
        </div>
      </div>
    </div>
  );
}
