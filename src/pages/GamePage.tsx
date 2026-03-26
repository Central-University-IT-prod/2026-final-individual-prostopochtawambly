import GameMain from "../shared/features/game/GameMain";
import { useRouteGuard } from "../shared/routing/useRouteGuard";
import { useGameState } from "../store/store";
export function GamePage() {
  const gs = useGameState();
  const needBreak = useRouteGuard(gs);
  if (!needBreak) {
    return null;
  }
  return (
    <div className="w-full justify-center flex">
      <div className="max-w-6xl">
        <GameMain />
      </div>
    </div>
  );
}
