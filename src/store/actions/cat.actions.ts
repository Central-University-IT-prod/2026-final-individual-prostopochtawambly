import { gameStore, updateState } from "../core/core";
import type { GameState } from "../../entities/game";
import { checkAns } from "../../shared/utils/answerChecker";
import { findPlayerInd } from "../helpers/players";
import { cloneBoard, markCellUsed, allCellsUsed } from "../helpers/board";

Object.assign(gameStore, {
  catChooseTarget(toWhomId: string) {
    updateState((gs) => {
      if (gs.stage !== "cat") {
        return gs;
      }
      if (!gs.cat) {
        return gs;
      }
      return {
        ...gs,
        cat: { ...gs.cat, toWhomId, state: "make_bet" },
      };
    });
  },
  catBet(bet: number) {
    updateState((gs) => {
      if (gs.stage !== "cat") {
        return gs;
      }
      if (!gs.cat) {
        return gs;
      }
      const possible = gs.round === 1 ? [100, 500] : [200, 1000];
      if (!possible.includes(bet)) {
        return gs;
      }
      return {
        ...gs,
        cat: { ...gs.cat, bet, state: "answer" },
      };
    });
  },
  catSendAnswer(ansText: string) {
    updateState((gs) => {
      if (gs.stage !== "cat") {
        return gs;
      }
      const ans = gs.cat;
      if (!ans || !ans.toWhomId || ans.bet == null) {
        return gs;
      }
      const pId = ans.toWhomId;
      const pInd = findPlayerInd(gs.players, pId);
      if (pInd === -1) {
        return gs;
      }
      const players = [...gs.players];
      const flag = checkAns(ansText, ans.catAnswer);
      players[pInd] = {
        ...players[pInd],
        score: players[pInd].score + (flag ? ans.bet : -ans.bet),
      };
      const board = cloneBoard(gs.board);
      markCellUsed(board, ans.themeInd, ans.cellInd);
      const nextStage: GameState["stage"] = allCellsUsed(board)
        ? "round_end"
        : "round_is";
      return {
        ...gs,
        players,
        board,
        whoChooseId: pId,
        active: null,
        cat: null,
        stage: nextStage,
      };
    });
  },
});