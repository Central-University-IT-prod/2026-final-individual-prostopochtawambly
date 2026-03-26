import type { GameState } from "../../entities/game";
function makeInt(n: number) {
  if (!Number.isFinite(n)) return null;
  return Math.floor(n);
}

function findPlayerById(players: GameState["players"], id: string) {
  return players.find((p) => p.id === id) ?? null;
}

function isAllInBet(gs: GameState, playerId: string, bet: number) {
  const p = findPlayerById(gs.players, playerId);
  if (!p) {
    return false;
  }
  return p.score > 0 && bet === p.score;
}

function hasAnyAllIn(gs: GameState, bets: { playerId: string; bet: number }[]) {
  for (const now of bets) {
    if (now.bet <= 0) {
      continue;
    }
    if (isAllInBet(gs, now.playerId, now.bet)) {
      return true;
    }
  }
  return false;
}

export { makeInt, findPlayerById, isAllInBet, hasAnyAllIn}