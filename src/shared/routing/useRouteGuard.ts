import { useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { GameState } from "../../entities/game";
import { pathForStage } from "./stageRoutes";

export function useRouteGuard(gs: GameState) {
  const nav = useNavigate();
  const loc = useLocation();
  const needed = useMemo(() => pathForStage(gs.stage), [gs.stage]);
  const flag = loc.pathname === needed;
  useEffect(() => {
    if (flag) {
      return;
    }
    nav(needed, { replace: true });
  }, [flag, needed, nav]);

  return flag;
}
