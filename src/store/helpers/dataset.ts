import type { DatasetType } from "../../data/types";
import { getRoundKey } from "../core/core";

function pickRandomCat(kit: DatasetType) {
  const cats = kit.specials?.cats || [];
  if (!cats.length) {
    return null;
  }
  return cats[Math.floor(Math.random() * cats.length)];
}
function findQuestionInKit(kit: DatasetType, round: 1 | 2, questionId: string) {
  const roundKey = getRoundKey(round);
  const themes = kit.rounds?.[roundKey]?.themes || [];
  for (const now of themes) {
    for (const now1 of now.questions) {
      if (now1.id === questionId) {
        return { themeTitle: now.title, q: now1 };
      }
    }
  }
  return null;
}

export { pickRandomCat, findQuestionInKit };