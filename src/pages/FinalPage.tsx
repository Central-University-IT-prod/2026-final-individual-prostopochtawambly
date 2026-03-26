import FinalMain from "../shared/features/final/FinalMain";
import { useRouteGuard } from "../shared/routing/useRouteGuard";
import { useGameState } from "../store/store";

export function FinalPage() {
  const gs = useGameState();
  const needBreak = useRouteGuard(gs);
  if (!needBreak) {
    return null;
  }
  return (
    <div className="mx-auto w-full max-w-6xl p-4 ">
      <FinalMain />
    </div>
  );
}
