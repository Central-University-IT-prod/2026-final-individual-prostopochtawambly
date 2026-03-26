import type { GameState } from "../../entities/game";
import type { Player } from "../../entities/player";
import { datasetsById } from "../../data/datasetManager";
import { gameStore, updateState } from "../core/core";
import { createBoard, chooseACell } from "../helpers/board";
import { defaultBoard, defaultState } from "../core/core";

Object.assign(gameStore, {
  reset: () => updateState(() => defaultState()),
  setPlayerCnt: (cnt: number) =>
    updateState((s) => ({ ...s, playerCount: cnt })),
  setStage(stage: GameState["stage"]) {
    updateState((s) => ({
      ...s,
      stage,
      active: null,
      cat: null,
      auction: null,
      final: null,
    }));
  },
  startGame: () =>
    updateState((s) => ({
      ...defaultState(),
      playerCount: s.playerCount || 3,
      stage: "start_names",
      namesOfPlayers: [],
      codesOfPlayers: [],
    })),
  setPlayers: (players: Player[]) =>
    updateState((s) => ({
      ...s,
      players,
      playerCount: players.length,
      stage: "dataset_select",
      whoChooseId: players[0]?.id || "",
      round: 1,
      board: defaultBoard(1),
      active: null,
      cat: null,
      auction: null,
      final: null,
      namesOfPlayers: [],
      codesOfPlayers: [],
    })),
  setNamesOfPlayers: (names: string[]) =>
    updateState((gs) => ({
      ...gs,
      namesOfPlayers: names,
    })),
  goToStartKeys: () =>
    updateState((gs) => ({
      ...gs,
      stage: "start_keys",
    })),
  setCodesOfPlayers(playerInd: number, code: string | null) {
    updateState((gs) => {
      const cnt = gs.playerCount || gs.namesOfPlayers.length || 3;
      const based = gs.codesOfPlayers.length
        ? gs.codesOfPlayers
        : Array.from({ length: cnt }, () => null);
      const copy = [...based];
      copy[playerInd] = code;
      return { ...gs, codesOfPlayers: copy };
    });
  },
  selectDataset(datasetId: string): boolean {
    let flag = true;
    updateState((elem) => {
      const kit = datasetsById[datasetId];
      if (!kit) {
        flag = false;
        return { ...elem };
      }
      try {
        const board = createBoard(kit, 1);
        if (!board) {
          flag = false;
          return { ...elem };
        }
        const specials = chooseACell(board, 4);
        specials.slice(0, 2).forEach(({ themeInd, cellInd }) => {
          board.themes[themeInd].cells[cellInd].type = "cat";
        });
        specials.slice(2, 4).forEach(({ themeInd, cellInd }) => {
          board.themes[themeInd].cells[cellInd].type = "auction";
        });
        const chooser = elem.whoChooseId || elem.players[0]?.id || "";
        return {
          ...elem,
          datasetId,
          round: 1,
          whoChooseId: chooser,
          board,
          stage: "round_intro",
          active: null,
          cat: null,
          auction: null,
          final: null,
        };
      } catch {
        flag = false;
        return { ...elem };
      }
    });
    return flag;
  },
});