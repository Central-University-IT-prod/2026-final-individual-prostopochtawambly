import type { Board, Theme, Cell } from "../../entities/board";
import type { DatasetType, ThemeType, QuestionType } from "../../data/types";

function createBoard(kit: DatasetType, round: 1 | 2): Board | null {
  const roundKey = round === 1 ? "round1" : "round2";
  const roundData = kit?.rounds?.[roundKey];
  const themes = roundData?.themes;
  if (!Array.isArray(themes) || themes.length !== 6) {
    return null;
  }
  const boardThemes: Theme[] = themes.map((them: ThemeType) => {
    if (
      !them?.id ||
      !them?.title ||
      !Array.isArray(them?.questions) ||
      them.questions.length !== 5
    ) {
      throw new Error("Seems like a bad theme dataset");
    }
    const cells: Cell[] = them.questions.map((q: QuestionType) => {
      if (!q?.id || !q.text || !q.answer) {
        throw new Error("Seems like a bad question dataset");
      }
      return {
        id: crypto.randomUUID(),
        price: q.price,
        status: "available",
        type: "def",
        questionId: q.id,
      };
    });
    return { id: them.id, title: them.title, cells };
  });
  return { round, themes: boardThemes };
}
function chooseACell(
  board: Board,
  cnt: number,
): Array<{ themeInd: number; cellInd: number }> {
  const coords: Array<{ themeInd: number; cellInd: number }> = [];
  for (let i = 0; i < board.themes.length; i++) {
    for (let j = 0; j < board.themes[i].cells.length; j++) {
      coords.push({ themeInd: i, cellInd: j });
    }
  }
  if (coords.length < cnt) {
    throw new Error("There are no cells");
  }
  for (let i = coords.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [coords[i], coords[j]] = [coords[j], coords[i]];
  }
  return coords.slice(0, cnt);
}
function markCellUsed(board: Board, themeInd: number, cellInd: number) {
  board.themes[themeInd].cells[cellInd] = {
    ...board.themes[themeInd].cells[cellInd],
    status: "used",
  };
}
function cloneBoard(board: Board): Board {
  return {
    round: board.round,
    themes: board.themes.map((them) => ({
      ...them,
      cells: them.cells.map((c) => ({ ...c })),
    })),
  };
}
function allCellsUsed(board: Board) {
  return board.themes.every((them) =>
    them.cells.every((cel) => cel.status === "used"),
  );
}
export type CellCord = { themeInd: number; cellInd: number };

export { createBoard, chooseACell, markCellUsed, cloneBoard, allCellsUsed };
