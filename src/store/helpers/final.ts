import type { GameState } from "../../entities/game";

function setFinalBet(
  bets: { playerId: string; bet: number }[],
  playerId: string,
  bet: number,
) {
  const i = bets.findIndex((bt) => bt.playerId === playerId);
  if (i == -1) {
    return [...bets, { playerId, bet }];
  }
  const copy = [...bets];
  copy[i] = { playerId, bet };
  return copy;
}
function answerFinal(
  answers: { playerId: string; answer: string }[],
  playerId: string,
  answer: string,
) {
  const i = answers.findIndex((bt) => bt.playerId === playerId);
  if (i == -1) {
    return [...answers, { playerId, answer }];
  }
  const copy = [...answers]
  copy[i] = {playerId, answer}
  return copy;
}

function getFinalPlayerId(gs: GameState) {
  const tmp = gs.final;
  if (!tmp) {
    return null;
  }
  return tmp.chosenPlayersId[tmp.currentPlayerIndex] ?? null;
}

function getFinalBet(f: GameState['final'], playerId: string) {
  if (!f) {
    return null;
  }
  return f.bets.find((bt) => bt.playerId === playerId)?.bet ?? null;
}

function getFinalAns(f: GameState['final'], playerId: string) {
  if (!f) {
    return null;
  }
  return f.answers.find((bt) => bt.playerId === playerId)?.answer ?? null;
}

export { setFinalBet, answerFinal, getFinalPlayerId, getFinalBet, getFinalAns };