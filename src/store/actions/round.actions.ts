import type { DatasetType } from "../../data/types";
import { datasetsById } from "../../data/datasetManager";
import { gameStore, updateState } from "../core/core";
import { createBoard, chooseACell } from "../helpers/board";
import { minScorePlayerId } from "../helpers/players";

Object.assign(gameStore, {
  startRoundBoard() {
    updateState((gs) => {
      if (gs.stage !== "round_intro") {
        return gs;
      }
      return { ...gs, stage: "round_is" };
    });
  },
  startSecondRound(): boolean {
    let flag = true;
    updateState((gs) => {
      const kit = gs.datasetId
        ? (datasetsById[gs.datasetId] as DatasetType | undefined)
        : undefined;
      if (!kit) {
        flag = false;
        return gs;
      }
      const board = createBoard(kit, 2);
      if (!board) {
        flag = false;
        return gs;
      }
      const specials = chooseACell(board, 4);
      specials.slice(0, 2).forEach(({ themeInd, cellInd }) => {
        board.themes[themeInd].cells[cellInd].type = "cat";
      });
      specials.slice(2, 4).forEach(({ themeInd, cellInd }) => {
        board.themes[themeInd].cells[cellInd].type = "auction";
      });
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
    });
    return flag;
  },
});