import { useRouteGuard } from "../shared/routing/useRouteGuard";
import { useGameState } from "../store/store";
import ResultsMain from "../shared/features/results/ResultsMain";

export function ResultsPage() {
  const gs = useGameState();
  const needBreak = useRouteGuard(gs);
  if (!needBreak) {
    return null;
  }
  return <ResultsMain />;
}
