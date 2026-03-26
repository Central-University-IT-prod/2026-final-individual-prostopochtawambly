import type { GameState } from "../../entities/game";
import type { DatasetType } from "../../data/types";
import { datasetsById } from "../../data/datasetManager";
import { checkAns } from "../../shared/utils/answerChecker";
import { gameStore, updateState, QUESTION_TIME } from "../core/core";
import { whatTimeLeft } from "../helpers/time";
import { findPlayerInd, currentChooserId } from "../helpers/players";
import { cloneBoard, markCellUsed, allCellsUsed } from "../helpers/board";
import { pickRandomCat, findQuestionInKit } from "../helpers/dataset";

Object.assign(gameStore, {
  openCell(themeInd: number, cellInd: number): boolean {
    let flag = true;
    updateState((gs) => {
      if (gs.stage !== "round_is") {
        flag = false;
        return gs;
      }
      const cell = gs.board.themes?.[themeInd]?.cells?.[cellInd];
      if (!cell || cell.status !== "available") {
        flag = false;
        return gs;
      }
      const kit = gs.datasetId
        ? (datasetsById[gs.datasetId] as DatasetType | undefined)
        : undefined;
      if (!kit) {
        flag = false;
        return gs;
      }
      const founded = findQuestionInKit(kit, gs.round, cell.questionId);
      if (!founded) {
        flag = false;
        return gs;
      }
      const chooser = currentChooserId(gs);
      const timerEndsWhen = Date.now() + QUESTION_TIME * 1000;
      const active: GameState["active"] = {
        themeInd,
        cellId: cell.id,
        cellInd,
        questionId: cell.questionId,
        openedBy: chooser,
        startPrice: cell.price,
        timerEndsWhen,
        capturedFrom: null,
        theme: founded.themeTitle,
        attemptedBy: [],
      };
      if (cell.type === "cat") {
        const catQuestion = pickRandomCat(kit);
        if (!catQuestion) {
          flag = false;
          return gs;
        }
        const cat: GameState["cat"] = {
          cellId: cell.id,
          themeInd,
          cellInd,
          openedById: chooser,
          toWhomId: null,
          bet: null,
          catQuestionId: catQuestion.id,
          catText: catQuestion.text,
          catAnswer: catQuestion.answer,
          catThemeTitle: "Кот в мешке",
          state: "choose_someone",
        };
        return { ...gs, active, cat, auction: null, stage: "cat" };
      }
      if (cell.type === "auction") {
        const auction: GameState["auction"] = {
          cellId: cell.id,
          themeInd,
          cellInd,
          openedById: chooser,
          questionId: cell.questionId,
          startPrice: cell.price,
          timerEndsWhen: 0,
          state: "betting",
          currentBetterIndex: 0,
          bets: gs.players.map((p) => ({ playerId: p.id, bet: 0 })),
          winnerBet: null,
          winnerId: null,
        };
        return { ...gs, active, auction, cat: null, stage: "auction" };
      }
      return { ...gs, active, cat: null, auction: null, stage: "question" };
    });
    return flag;
  },
  captureFrom(playerId: string) {
    updateState((gs) => {
      if (gs.stage !== "question") {
        return gs;
      }
      if (!gs.active) {
        return gs;
      }
      if (gs.active.capturedFrom) {
        return gs;
      }
      if (gs.active.attemptedBy.includes(playerId)) {
        return gs;
      }
      return { ...gs, active: { ...gs.active, capturedFrom: playerId } };
    });
  },
  sendAnswer(ansText: string) {
    updateState((gs) => {
      if (gs.stage !== "question") {
        return gs;
      }
      const ans = gs.active;
      if (!ans || !ans.capturedFrom) {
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
      const pId = ans.capturedFrom;
      const pInd = findPlayerInd(gs.players, pId);
      if (pInd === -1) {
        return gs;
      }
      const players = [...gs.players];
      const price = ans.startPrice;
      const flag = checkAns(ansText, founded.q.answer);
      if (flag) {
        players[pInd] = {
          ...players[pInd],
          score: players[pInd].score + price,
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
          stage: nextStage,
        };
      }
      players[pInd] = { ...players[pInd], score: players[pInd].score - price };
      const attemptedBy = ans.attemptedBy.includes(pId)
        ? ans.attemptedBy
        : [...ans.attemptedBy, pId];
      const remains = gs.players.some(
        (player) => !attemptedBy.includes(player.id),
      );
      if (remains) {
        return {
          ...gs,
          players,
          active: {
            ...ans,
            capturedFrom: null,
            attemptedBy,
            timerEndsWhen: Date.now() + QUESTION_TIME * 1000,
          },
        };
      }
      const board = cloneBoard(gs.board);
      markCellUsed(board, ans.themeInd, ans.cellInd);
      const nextStage: GameState["stage"] = allCellsUsed(board)
        ? "round_end"
        : "round_is";
      return {
        ...gs,
        players,
        board,
        whoChooseId: ans.openedBy,
        active: null,
        stage: nextStage,
      };
    });
  },
  syncAllTimers() {
    updateState((gs) => {
      if (gs.stage !== "question") {
        return gs;
      }
      const ans = gs.active;
      if (!ans) {
        return gs;
      }
      if (whatTimeLeft(ans.timerEndsWhen) > 0) {
        return gs;
      }
      if (!ans.capturedFrom) {
        const board = cloneBoard(gs.board);
        markCellUsed(board, ans.themeInd, ans.cellInd);
        const nextStage: GameState["stage"] = allCellsUsed(board)
          ? "round_end"
          : "round_is";
        return {
          ...gs,
          board,
          whoChooseId: ans.openedBy,
          active: null,
          stage: nextStage,
        };
      }
      const pId = ans.capturedFrom;
      const pInd = findPlayerInd(gs.players, pId);
      if (pInd === -1) {
        return gs;
      }
      const players = [...gs.players];
      players[pInd] = {
        ...players[pInd],
        score: players[pInd].score - ans.startPrice,
      };
      const attemptedBy = ans.attemptedBy.includes(pId)
        ? ans.attemptedBy
        : [...ans.attemptedBy, pId];
      const remains = gs.players.some(
        (player) => !attemptedBy.includes(player.id),
      );
      if (remains) {
        return {
          ...gs,
          players,
          active: {
            ...ans,
            capturedFrom: null,
            attemptedBy,
            timerEndsWhen: Date.now() + QUESTION_TIME * 1000,
          },
        };
      }
      const board = cloneBoard(gs.board);
      markCellUsed(board, ans.themeInd, ans.cellInd);
      const nextStage: GameState["stage"] = allCellsUsed(board)
        ? "round_end"
        : "round_is";
      return {
        ...gs,
        players,
        board,
        whoChooseId: ans.openedBy,
        active: null,
        stage: nextStage,
      };
    });
  },
});
