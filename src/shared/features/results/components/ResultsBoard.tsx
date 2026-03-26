import { motion, AnimatePresence } from "framer-motion";
import type { Player } from "../../../../entities/player";
type ResultsBoardProps = {
  show: boolean;
  sorted: Player[];
  sendFireworks: () => void;
  playAgain: () => void;
  funcRestart: () => void;
  funcCopy: () => void;
};
export default function ResultsBoard({
  show,
  sorted,
  sendFireworks,
  playAgain,
  funcRestart,
  funcCopy,
}: ResultsBoardProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.35 }}
          className="mt-4"
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="text-lg font-semibold text-panel-header">Итоговая таблица</div>
            <button
              type="button"
              className="rounded-2xl border border-border bg-sub-btn px-3 py-2 text-sm hover:bg-sub-btn-hover"
              onClick={() => sendFireworks()}
            >
              Запуск фейерверка
            </button>
          </div>
          <div className="grid gap-2 md:grid-cols-3">
            {sorted.map((p, idx) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * idx, duration: 0.25 }}
                className="rounded-2xl border border-border bg-subpanel p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-medium">
                    {idx === 0 ? "🏆 " : ""}
                    {p.name}
                  </div>
                  <div className="text-sm opacity-subtext">#{idx + 1}</div>
                </div>
                <div className="mt-1 text-2xl font-semibold">{p.score}</div>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
              onClick={playAgain}
            >
              Сыграть снова
            </button>
            <button
              type="button"
              className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
              onClick={funcRestart}
            >
              На главную
            </button>
            <button
              type="button"
              className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
              onClick={funcCopy}
            >
              Скопировать результаты
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
