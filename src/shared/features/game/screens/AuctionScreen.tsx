import { useEffect, useMemo, useRef, useState } from "react";
import { useGameState, gameStore } from "../../../../store/store";
import { datasetsById } from "../../../../data/datasetManager";
import type { DatasetType } from "../../../../data/types";
import { getRoundKey } from "../../../../store/store";
import { useVoice } from "../../../../shared/hooks/useVoice";
import { Mic, Speech } from "lucide-react";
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

export default function AuctionScreen() {
  const gs = useGameState();
  const [bet, setBet] = useState("");
  const [ans, setAns] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { listening, startListening, speak } = useVoice("ru-RU");
  const kit = useMemo(() => {
    if (!gs.datasetId) {
      return null;
    }
    return datasetsById[gs.datasetId] as DatasetType | undefined;
  }, [gs.datasetId]);

  const qInfo = useMemo(() => {
    if (!kit || !gs.auction) {
      return null;
    }
    return findQuestion(kit, gs.round, gs.auction.questionId);
  }, [kit, gs.round, gs.auction]);

  useEffect(() => {
    if (gs.stage !== "auction") {
      return;
    }
    if (gs.auction?.state === "answer") {
      inputRef.current?.focus();
    }
  }, [gs.stage, gs.auction?.state]);

  if (!gs.auction) {
    return (
      <div className="rounded-2xl border border-border bg-panel p-4">
        <div className="mb-3 text-lg font-semibold">Аукцион</div>
        <div className="opacity-subtext">Нет данных аукциона</div>
      </div>
    );
  }

  const curPlayer = gs.players[gs.auction.currentBetterIndex];
  const startPrice = gs.auction.startPrice;
  const curScore = curPlayer?.score ?? 0;
  const canBet = curScore >= startPrice;
  const allInMode = gs.auction.bets.some((b) => {
    const p = gs.players.find((x) => x.id === b.playerId);
    return p && p.score > 0 && b.bet === p.score;
  });
  const winner = gs.players.find((p) => p.id === gs.auction?.winnerId);
  const aBet = () => {
    if (!curPlayer) return;
    if (!canBet) return;
    const v = Number(bet);
    if (!Number.isFinite(v)) return;
    if (allInMode) {
      gameStore.auctionBet(curPlayer.score);
      setBet("");
      return;
    }
    gameStore.auctionBet(v);
    setBet("");
  };

  const sendAns = () => {
    gameStore.auctionSendAnswer(ans);
    setAns("");
  };

  return (
    <div className="rounded-2xl border border-border bg-panel p-4">
      <div className="mb-3 flex items-center justify-between gap-4">
        <div className="text-lg font-semibold text-panel-header">
          Аукцион ({gs.auction.startPrice})
        </div>
      </div>
      <div className="text-sm opacity-subtext">
        Тема:{" "}
        <span className="font-medium !opacity-100 text-panel-text">
          {qInfo?.themeTitle ?? "-"}
        </span>
      </div>
      {gs.auction.state === "betting" && (
        <div className="mt-4 space-y-4">
          <div className="rounded-2xl border border-border p-4 bg-subpanel">
            <div className="text-sm opacity-subtext-opacity">Ходит:</div>
            <div className="text-lg font-semibold">
              {curPlayer?.name ?? "-"}
            </div>
            <div className="mt-1 text-sm opacity-subtext">
              {allInMode ? (
                <span>
                  Режим ва-банк: можно только{" "}
                  <span className="font-semibold text-panel-text !opacity-100">
                    отказ
                  </span>{" "}
                  {canBet && (
                    <>
                      или{" "}
                      <span className="font-semibold text-panel-text !opacity-100">
                        {curScore}
                      </span>
                    </>
                  )}
                </span>
              ) : canBet ? (
                <span>
                  Мин: {startPrice} · Макс: {curScore}
                </span>
              ) : (
                <span>
                  Ставка недоступна (нужно {startPrice}, у вас {curScore})
                </span>
              )}
            </div>
          </div>

          <div className="flex max-md:flex-col gap-2 flex-row">
            <input
              id="auction-bet-input"
              name="auctionBet"
              autoComplete="off"
              disabled={!canBet}
              value={bet}
              onChange={(e) => setBet(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  aBet();
                }
              }}
              className="flex-1 rounded-2xl border border-border bg-transparent px-3 py-2 outline-none disabled:opacity-disabled disabled:cursor-not-allowed"
              placeholder={!canBet ? "Только отказ" : "Введите вашу ставку"}
            />
            <button
              type="button"
              onClick={aBet}
              disabled={!canBet}
              className="rounded-2xl border border-border bg-sub-btn px-3 py-2 hover:bg-sub-btn-hover disabled:opacity-disabled disabled:cursor-not-allowed"
            >
              Поставить
            </button>
            <button
              type="button"
              onClick={() => gameStore.auctionNo()}
              className="rounded-2xl border border-border bg-sub-btn px-3 py-2 hover:bg-sub-btn-hover"
            >
              Отказ
            </button>
            <button
              type="button"
              onClick={() => gameStore.auctionFinish()}
              className="rounded-2xl border border-border bg-sub-btn px-3 py-2 hover:bg-sub-btn-hover"
            >
              Закончить торги
            </button>
          </div>

          <div className="mt-2 rounded-2xl border border-border bg-subpanel p-3">
            <div className="mb-2 text-sm font-medium">Ставки:</div>
            <div className="grid gap-2 md:grid-cols-3">
              {gs.auction.bets.map((b) => {
                const p = gs.players.find((x) => x.id === b.playerId);
                return (
                  <div
                    key={b.playerId}
                    className="rounded-2xl border border-border bg-panel px-3 py-2"
                  >
                    <div className="text-sm opacity-subtext">
                      {p?.name ?? b.playerId}
                    </div>
                    <div className="text-lg font-semibold">{b.bet}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {gs.auction.state === "answer" && (
        <div className="mt-4 space-y-3">
          <div className="rounded-2xl border border-border bg-subpanel p-3">
            <div className="text-sm opacity-subtext">Победитель:</div>
            <div className="text-lg font-semibold text-panel-header">
              {winner?.name ?? gs.auction.winnerId}
            </div>
            <div className="text-sm opacity-subtext">
              Ставка: {gs.auction.winnerBet}
            </div>
          </div>
          <div className="flex justify-between">
            <div className="text-lg">{qInfo?.q.text ?? "Вопрос не найден"}</div>
            <button
              onClick={() => qInfo?.q.text && speak(qInfo?.q.text)}
              className="p-2 rounded-xl border border-border bg-sub-btn hover:bg-sub-btn-hover"
            >
              <Speech size={20} />
            </button>
          </div>

          {gs.devMode && qInfo?.q.answer && (
            <div className="text-sm opacity-subtext">
              Ответ (dev):{" "}
              <span className="font-medium text-panel-text !opacity-100">
                {qInfo.q.answer}
              </span>
            </div>
          )}

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="auction-answer-input"
              name="auctionAnswer"
              autoComplete="off"
              ref={inputRef}
              value={ans}
              onChange={(e) => setAns(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendAns();
              }}
              className="flex-1 rounded-2xl border border-border bg-transparent px-3 py-2 outline-none"
              placeholder="Введите ответ"
            />
            <button
              type="button"
              onClick={sendAns}
              className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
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
        </div>
      )}
    </div>
  );
}
