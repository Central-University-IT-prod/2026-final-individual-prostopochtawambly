import { useGameState } from "../store/store";
import { useRouteGuard } from "../shared/routing/useRouteGuard";
import StartPageMain from "../shared/features/start/StartPageMain";

export function StartPage() {
  const gs = useGameState();
  const needBreak = useRouteGuard(gs);

  if (!needBreak) {
    return null;
  }

  return <StartPageMain />;
}