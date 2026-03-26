import { motion, AnimatePresence } from "framer-motion";
import type { Player } from "../../../../entities/player";
type WinnerHeroProps = {
  winner: Player | null;
  animatedScore: number;
  sendFireworks: () => void;
};
export default function WinnerHero({ winner, animatedScore, sendFireworks }: WinnerHeroProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={winner?.id ?? "no-winner"}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -14 }}
        transition={{ duration: 0.35 }}
        className="rounded-2xl border border-border bg-subpanel p-4"
        onClick={() => sendFireworks()}
        role="button"
        tabIndex={0}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.05, duration: 0.35 }}
          className="text-center"
        >
          <motion.div
            className="text-2xl sm:text-3xl md:text-4xl font-semibold text-panel-header"
            initial={{ letterSpacing: "0.02em" }}
            animate={{ letterSpacing: ["0.02em", "0.08em", "0.02em"] }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            {winner ? winner.name : "Победителя нет"}
          </motion.div>

          <div className="mt-2 text-sm opacity-subtext">Победитель</div>
          <motion.div
            className="mt-4 text-5xl sm:text-6xl md:text-7xl font-extrabold"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.5, ease: "easeOut" }}
          >
            {animatedScore}
          </motion.div>
          <motion.div
            className="mt-2 text-sm opacity-subtext"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.4 }}
          >
            очков
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
