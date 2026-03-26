import type { Player } from "../../entities/player";
import type { GameState } from "../../entities/game";

function findPlayerInd(players: Player[], id: string) {
  return players.findIndex((p) => p.id === id);
}
function minScorePlayerId(players: Player[]) {
  if (!players.length) {
    return "";
  }
  let best = players[0];
  for (const now of players) {
    if (now.score < best.score) {
      best = now;
    }
  }
  return best.id;
}
function currentChooserId(gs: GameState) {
  return gs.whoChooseId || gs.players[0]?.id || "";
}

export { findPlayerInd, minScorePlayerId, currentChooserId };