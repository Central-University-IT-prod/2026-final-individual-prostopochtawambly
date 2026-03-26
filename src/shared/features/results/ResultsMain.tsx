import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useSound } from "../../sound/useSound";
import { useGameState, gameStore } from "../../../store/store";
import WinnerHero from "./components/TheWinner";
import ResultsBoard from "./components/ResultsBoard";
import { fireworkBurst, fireworksShow, useCountUp } from "./utils/animations";

export default function ResultsMain() {
  const gs = useGameState();
  const navigate = useNavigate();
  const { play, unlock } = useSound({ enabled: true, volume: 0.9 });
  const sorted = useMemo(
    () => gs.players.slice().sort((a, b) => b.score - a.score),
    [gs.players],
  );
  const winner = sorted[0] ?? null;
  const winnerScore = winner?.score ?? 0;
  const animatedScore = useCountUp(winnerScore, 900);
  const [showBoard, setShowBoard] = useState(false);
  useEffect(() => {
    void unlock();
    void play("finishing");

    fireworksShow();
    const id = window.setTimeout(() => setShowBoard(true), 1200);
    return () => window.clearTimeout(id);
  }, []);

  function restart() {
    gameStore.reset();
    navigate("/");
  }
  function playAgain() {
    gameStore.startGame();
    navigate("/start");
  }
  function copyResults() {
    const lines = sorted
      .map((p, i) => `${i + 1}. ${p.name} - ${p.score}`)
      .join("\n");
    navigator.clipboard
      .writeText(lines)
      .then(() => fireworkBurst(0.5, 0.2, 80))
      .catch(() => {});
  }
  return (
    <div className="relative">
      <div className="mx-auto w-full max-w-6xl px-2: md:px-0">
        <div className="rounded-2xl border border-border bg-panel p-4 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-100 overflow-hidden">
            <motion.div
              className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-primary"
              animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.35, 0.25] }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute -bottom-28 -right-28 h-72 w-72 rounded-full bg-primary"
              animate={{ scale: [1, 1.18, 1], opacity: [0.22, 0.32, 0.22] }}
              transition={{
                duration: 3.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>

          <div className="relative">
            <div className="mb-2 text-sm opacity-subtext">Конец игры</div>

            <WinnerHero
              winner={winner}
              animatedScore={animatedScore}
              sendFireworks={() => fireworksShow()}
            />

            <ResultsBoard
              show={showBoard}
              sorted={sorted}
              sendFireworks={() => fireworksShow()}
              playAgain={playAgain}
              funcRestart={restart}
              funcCopy={copyResults}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
