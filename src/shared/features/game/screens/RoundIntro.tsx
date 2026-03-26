import { useEffect, useState } from "react";
import { useGameState, gameStore } from "../../../../store/store";
export default function RoundIntro() {
  const gs = useGameState();
  const [phase, setPhase] = useState<"in" | "out">("in");
  useEffect(() => {
    const timer1 = window.setTimeout(() => setPhase("out"), 1000);
    const timer2 = window.setTimeout(
      () => gameStore.setStage("round_is"),
      1500,
    );
    return () => {
      window.clearTimeout(timer1);
      window.clearTimeout(timer2);
    };
  }, []);
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div
        className={`w-full max-w-2xl rounded-2xl border border-border bg-panel p-10 text-center transition duration-300 ease-out ${phase === "in" ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
      >
        <div className="text-panel-header text-5xl font-extrabold">
          ROUND {gs.round}
        </div>
        <p className="mt-4 text-panel-text-secondary">Игра сейчас начнется!</p>
      </div>
    </div>
  );
}
