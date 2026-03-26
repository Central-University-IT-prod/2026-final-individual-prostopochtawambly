import { useEffect, useRef, useState } from "react";
import type { Player } from "../../../../entities/player";
import { gameStore } from "../../../../store/store";
type FinalBetProps = {
  currentPlayer: Player | null;
};
export default function FinalBet({ currentPlayer }: FinalBetProps) {
  const currentName = currentPlayer?.name ?? "-";
  const max = Math.max(1, currentPlayer?.score ?? 1);
  const [bet, setBet] = useState<number>(() => Math.min(Math.max(1, 1), max));
  const betRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    const id = window.setTimeout(() => betRef.current?.focus(), 0);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <div className="rounded-2xl border border-border bg-panel p-4">
      <div className="mb-2 text-lg font-semibold">Ставка</div>
      <div className="text-sm opacity-subtext">
        Игрок:{" "}
        <span className="font-medium text-panel-text !opacity-100">
          {currentName}
        </span>
      </div>
      <div className="text-sm opacity-subtext">
        Текущий счёт:{" "}
        <span className="font-medium text-panel-text !opacity-100">
          {currentPlayer?.score ?? "-"}
        </span>
      </div>
      <div className="mt-4 rounded-2xl border border-border bg-subpanel p-3">
        <div className="text-sm opacity-subtext">
          Введите ставку (1...{max})
        </div>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            ref={betRef}
            type="number"
            min={1}
            max={max}
            value={bet}
            onChange={(e) => setBet(Number(e.target.value))}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                gameStore.finalSetBet(bet);
              }
            }}
            className="flex-1 rounded-2xl border border-border bg-transparent px-3 py-2 outline-none"
            placeholder="Ставка"
          />

          <button
            type="button"
            onClick={() => gameStore.finalSetBet(bet)}
            className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
          >
            Подтвердить
          </button>
        </div>
      </div>
    </div>
  );
}
