import { useEffect, useRef, useState } from "react";
import { useGameState, gameStore } from "../../../../store/store";
import { useVoice } from "../../../../shared/hooks/useVoice";
import { Mic, Speech } from "lucide-react";
export default function CatScreen() {
  const gs = useGameState();
  const [ans, setAns] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { listening, startListening, speak } = useVoice("ru-RU");
  useEffect(() => {
    if (gs.stage !== "cat") {
      return;
    }
    if (gs.cat?.state === "answer") {
      inputRef.current?.focus();
    }
  }, [gs.stage, gs.cat?.state]);

  if (!gs.cat) {
    return (
      <div className="rounded-2xl border border-border bg-panel p-4">
        <div className="mb-3 text-lg font-semibold">Кот в мешке</div>
        <div className="opacity-subtext">Нет данных кота.</div>
      </div>
    );
  }
  const openedBy =
    gs.players.find((p) => p.id === gs.cat?.openedById)?.name ?? "-";
  const target = gs.players.find((p) => p.id === gs.cat?.toWhomId)?.name ?? "-";
  const sendAns = () => {
    gameStore.catSendAnswer(ans);
    setAns("");
  };

  return (
    <div className="rounded-2xl border border-border bg-panel p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="text-lg font-semibold text-panel-header">
          Кот в мешке
        </div>
      </div>

      <div className="text-sm opacity-subtext">
        Открыл:{" "}
        <span className="font-medium !opacity-100 text-panel-text">
          {openedBy}
        </span>
      </div>

      {gs.cat.state === "choose_someone" && (
        <div className="mt-4">
          <div className="font-medium">Кому отдаём кота?</div>
          <div className="mt-4 grid gap-2 md:grid-cols-3">
            {gs.players.map((p) => (
              <button
                key={p.id}
                type="button"
                className="rounded-2xl border border-border bg-sub-btn px-3 py-3 hover:bg-sub-btn-hover"
                onClick={() => gameStore.catChooseTarget(p.id)}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {gs.cat.state === "make_bet" && (
        <div className="mt-4 space-y-3">
          <div className="text-sm opacity-subtext">
            Игрок:{" "}
            <span className="font-medium text-panel-text !opacity-100">
              {target}
            </span>{" "}
            выбирает ставку
          </div>
          <div className="flex flex-wrap gap-2">
            {(gs.round === 1 ? [100, 500] : [200, 1000]).map((b) => (
              <button
                key={b}
                type="button"
                className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
                onClick={() => gameStore.catBet(b)}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
      )}

      {gs.cat.state === "answer" && (
        <div className="mt-4 space-y-3">
          <div className="text-sm opacity-subtext">
            Отвечает:{" "}
            <span className="font-medium text-panel-text !opacity-100">
              {target}
            </span>
            , ставка:{" "}
            <span className="font-semibold text-panel-text !opacity-100">
              {gs.cat.bet}
            </span>
          </div>

          <div className='flex justify-between'>
            <div className="text-lg text-panel-text">{gs.cat.catText}</div>
            <button
              onClick={() => gs.cat?.catText && speak(gs.cat?.catText)}
              className="p-2 rounded-xl border border-border bg-sub-btn hover:bg-sub-btn-hover"
            >
              <Speech size={20} />
            </button>
          </div>

          {gs.devMode && (
            <div className="text-sm opacity-subtext">
              Ответ (dev):{" "}
              <span className="font-medium text-panel-text !opacity-100">
                {gs.cat.catAnswer}
              </span>
            </div>
          )}

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="cat-answer-input"
              name="catAnswer"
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
