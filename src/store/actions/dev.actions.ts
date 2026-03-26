import { datasetsById } from "../../data/datasetManager";
import type { DatasetType } from "../../data/types";
import type { Board } from "../../entities/board";
import { gameStore, updateState } from "../core/core";
import { chooseACell, createBoard } from "../helpers/board";
import { findPlayerInd, minScorePlayerId } from "../helpers/players";
function plantSpecials(board: Board) {
  const coords = chooseACell(board, 4);
  coords.slice(0, 2).forEach(({ themeInd, cellInd }) => {
    board.themes[themeInd].cells[cellInd].type = "cat";
  });
  coords.slice(2, 4).forEach(({ themeInd, cellInd }) => {
    board.themes[themeInd].cells[cellInd].type = "auction";
  });
}

Object.assign(gameStore, {
  devSetScore(playerId: string, score: number) {
    updateState((gs) => {
      const i = findPlayerInd(gs.players, playerId);
      if (i === -1) {
        return gs;
      }
      if (!Number.isFinite(score)) {
        return gs;
      }
      const next = [...gs.players];
      next[i] = { ...next[i], score: Math.floor(score) };
      return { ...gs, players: next };
    });
  },
  toggleDevMode() {
    updateState((gs) => {
      return { ...gs, devMode: !gs.devMode };
    });
  },
  devPrevRound(): boolean {
    let flag = true;

    updateState((gs) => {
      if (!gs.datasetId) {
        flag = false;
        return gs;
      }
      const kit = datasetsById[gs.datasetId] as DatasetType | undefined;
      if (!kit) {
        flag = false;
        return gs;
      }
      if (gs.round === 1) {
        const chooser = gs.players[0]?.id || "";
        return {
          ...gs,
          stage: "round_intro",
          whoChooseId: chooser,
          active: null,
          cat: null,
          auction: null,
          final: null,
        };
      }
      const board = createBoard(kit, 1);
      if (!board) {
        flag = false;
        return gs;
      }
      plantSpecials(board);
      const chooser = gs.players[0]?.id || "";
      return {
        ...gs,
        round: 1,
        board,
        whoChooseId: chooser,
        stage: "round_intro",
        active: null,
        cat: null,
        auction: null,
        final: null,
      };
    });
    return flag;
  },
  devNextRound(): boolean {
    let flag = true;
    updateState((gs) => {
      if (!gs.datasetId) {
        flag = false;
        return gs;
      }
      const kit = datasetsById[gs.datasetId] as DatasetType | undefined;
      if (!kit) {
        flag = false;
        return gs;
      }
      if (gs.round === 1) {
        const board = createBoard(kit, 2);
        if (!board) {
          flag = false;
          return gs;
        }
        plantSpecials(board);
        const chooser = minScorePlayerId(gs.players) || gs.players[0]?.id || "";
        return {
          ...gs,
          round: 2,
          board,
          whoChooseId: chooser,
          stage: "round_intro",
          active: null,
          cat: null,
          auction: null,
          final: null,
        };
      }
      if (!kit.final) {
        flag = false;
        return gs;
      }
      const approved = gs.players.filter((p) => p.score > 0).map((p) => p.id);
      if (!approved.length) {
        return {
          ...gs,
          stage: "results",
          final: null,
          active: null,
          cat: null,
          auction: null,
        };
      }
      return {
        ...gs,
        stage: "round_final",
        final: {
          chosenPlayersId: approved,
          theme: kit.final.theme,
          step: "intro",
          currentPlayerIndex: 0,
          bets: [],
          answers: [],
          timerEndsWhen: 0,
        },
        active: null,
        cat: null,
        auction: null,
      };
    });
    return flag;
  },
}); 
