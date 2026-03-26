import type { GameState } from "../../entities/game";
import type { DatasetType } from "../../data/types";
import { datasetsById } from "../../data/datasetManager";
import { checkAns } from "../../shared/utils/answerChecker";
import { gameStore, updateState } from "../core/core";
import { findPlayerInd } from "../helpers/players";
import { cloneBoard, markCellUsed, allCellsUsed } from "../helpers/board";
import { findQuestionInKit } from "../helpers/dataset";
import { makeInt,findPlayerById, hasAnyAllIn } from "../helpers/auction";
Object.assign(gameStore, {
  auctionBet(bet: number) {
    updateState((gs) => {
      if (gs.stage !== "auction") {
        return gs;
      }
      const ans = gs.auction;
      if (!ans || ans.state !== "betting") {
        return gs;
      }
      const cur = gs.players[ans.currentBetterIndex];
      if (!cur) return gs;
      const min = ans.startPrice;
      const max = cur.score;
      if (max < min) {
        return gs;
      }
      const b = makeInt(bet);
      if (b == null) {
        return gs;
      }
      const allInMode = hasAnyAllIn(gs, ans.bets);
      if (allInMode) {
        if (!(cur.score > 0 && b === cur.score)) {
          return gs;
        }
      } else {
        if (b < min || b > max) return gs;
      }
      const bets = ans.bets.map((bt) =>
        bt.playerId === cur.id ? { ...bt, bet: b } : bt,
      );
      const nextInd = (ans.currentBetterIndex + 1) % gs.players.length;
      return {
        ...gs,
        auction: {
          ...ans,
          bets,
          currentBetterIndex: nextInd,
        },
      };
    });
  },
  auctionNo() {
    updateState((gs) => {
      if (gs.stage !== "auction") {
        return gs;
      }
      const ans = gs.auction;
      if (!ans || ans.state !== "betting") {
        return gs;
      }
      const nextInd = (ans.currentBetterIndex + 1) % gs.players.length;
      return { ...gs, auction: { ...ans, currentBetterIndex: nextInd } };
    });
  },
  auctionFinish() {
    updateState((gs) => {
      if (gs.stage !== "auction") {
        return gs;
      }
      const ans = gs.auction;
      if (!ans || ans.state !== "betting") {
        return gs;
      }
      let winnerId: string | null = null;
      let winnerBet: number | null = null;
      for (const now of ans.bets) {
        if (now.bet <= 0) {
          continue;
        }
        if (winnerBet == null || now.bet > winnerBet) {
          winnerBet = now.bet;
          winnerId = now.playerId;
        }
      }
      if (!winnerId || winnerBet == null) {
        const opener = findPlayerById(gs.players, ans.openedById);
        if (!opener) {
          return gs;
        }
        if (opener.score >= ans.startPrice) {
            winnerId = ans.openedById;
            winnerBet = ans.startPrice;
        } else {
            const board = cloneBoard(gs.board);
            markCellUsed(board, ans.themeInd, ans.cellInd);
            const nextStage: GameState['stage'] = allCellsUsed(board) ? 'round_end' : 'round_is';
            return {
                ...gs, 
                board, 
                whoChooseId: ans.openedById,
                active: null,
                auction: null,
                stage: nextStage
            }
        }
      }
      return {
        ...gs,
        auction: { ...ans, winnerId, winnerBet, state: "answer" },
      };
    });
  },
  auctionSendAnswer(ansText: string) {
    updateState((gs) => {
      if (gs.stage !== "auction") {
        return gs;
      }
      const ans = gs.auction;
      if (
        !ans ||
        ans.state !== "answer" ||
        !ans.winnerId ||
        ans.winnerBet == null
      ) {
        return gs;
      }
      const kit = gs.datasetId
        ? (datasetsById[gs.datasetId] as DatasetType | undefined)
        : undefined;
      if (!kit) {
        return gs;
      }
      const founded = findQuestionInKit(kit, gs.round, ans.questionId);
      if (!founded) {
        return gs;
      }
      const pId = ans.winnerId;
      const pInd = findPlayerInd(gs.players, pId);
      if (pInd === -1) {
        return gs;
      }
      const players = [...gs.players];
      const flag = checkAns(ansText, founded.q.answer);
      players[pInd] = {
        ...players[pInd],
        score: players[pInd].score + (flag ? ans.winnerBet : -ans.winnerBet),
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
        auction: null,
        stage: nextStage,
      };
    });
  },
});
