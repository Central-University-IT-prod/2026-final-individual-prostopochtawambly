import { useEffect } from "react";
import type { GameState } from "../../../../entities/game";
import { gameStore } from "../../../../store/store";

export function useQuestionHotkeys(gs: GameState, stage: GameState["stage"]) {
  useEffect(() => {
    if (gs.stage !== stage) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      const gottenId =
        (gs.active as { capturedFrom?: string | null })?.capturedFrom ?? null;
      if (gottenId) {
        return;
      }
      if (e.ctrlKey || e.altKey || e.metaKey) {
        return;
      }
      const code = e.code;
      const player = gs.players.find((p) => p.key === code);
      if (!player) {
        return;
      }
      e.preventDefault();
      gameStore.captureFrom(player.id);
    };

    window.addEventListener("keydown", onKeyDown, { capture: true });
    return () =>
      window.removeEventListener("keydown", onKeyDown, {
        capture: true,
      } as AddEventListenerOptions);
  }, [gs.stage, stage, gs.players, gs.active]);
}
