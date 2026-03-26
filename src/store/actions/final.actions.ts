import { datasetsById } from "../../data/datasetManager";
import type { DatasetType } from "../../data/types";
import { checkAns } from "../../shared/utils/answerChecker";
import { gameStore, updateState } from "../core/core";
import { findPlayerInd } from "../helpers/players";
import {
  setFinalBet,
  answerFinal,
  getFinalPlayerId,
  getFinalBet,
  getFinalAns,
} from "../helpers/final";
import { FINAL_TIME } from "../core/core";
import { whatTimeLeft } from "../helpers/time";
Object.assign(gameStore, {
  startFinal(): boolean {
    let flag = true;
    updateState((gs) => {
      const kit = gs.datasetId
        ? (datasetsById[gs.datasetId] as DatasetType | undefined)
        : undefined;
      if (!kit || !kit.final) {
        flag = false;
        return gs;
      }
      const approved = gs.players
        .filter((pl) => pl.score > 0)
        .map((pl) => pl.id);
      if (!approved.length) {
        flag = false;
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
  finalGoToBets() {
    updateState((gs) => {
      if (gs.stage !== "round_final" || !gs.final) {
        return gs;
      }
      if (gs.final.step !== "intro") {
        return gs;
      }
      return {
        ...gs,
        final: { ...gs.final, step: "ready", currentPlayerIndex: 0 },
      };
    });
  },
  finalBetReadyConfirm() {
    updateState((gs) => {
      if (gs.stage !== "round_final" || !gs.final) {
        return gs;
      }
      if (gs.final.step !== "ready") {
        return gs;
      }
      return { ...gs, final: { ...gs.final, step: "bet" } };
    });
  },
  finalSetBet(bet: number) {
    updateState((gs) => {
      if (gs.stage !== "round_final" || !gs.final) {
        return gs;
      }
      if (gs.final.step !== "bet") {
        return gs;
      }
      const playerId = getFinalPlayerId(gs);
      if (!playerId) {
        return gs;
      }
      const p = gs.players.find((x) => x.id === playerId);
      if (!p) {
        return gs;
      }
      if (!Number.isFinite(bet)) {
        return gs;
      }
      const b = Math.floor(bet);
      if (b < 1 || b > p.score) {
        return gs;
      }
      const bets = setFinalBet(gs.final.bets, playerId, b);
      const nextIndex = gs.final.currentPlayerIndex + 1;
      const finishedBets = nextIndex >= gs.final.chosenPlayersId.length;
      return {
        ...gs,
        final: {
          ...gs.final,
          bets,
          currentPlayerIndex: finishedBets ? 0 : nextIndex,
          step: finishedBets ? "answer_ready" : "ready",
        },
      };
    });
  },
  finalAnswerReadyConfirm() {
    updateState((gs) => {
      if (gs.stage !== "round_final" || !gs.final) {
        return gs;
      }
      if (gs.final.step !== "answer_ready") {
        return gs;
      }
      return {
        ...gs,
        final: {
          ...gs.final,
          step: "answer",
          timerEndsWhen: Date.now() + FINAL_TIME * 1000,
        },
      };
    });
  },
  finalSendAnswer(ansText: string) {
    updateState((gs) => {
      if (gs.stage !== "round_final" || !gs.final) {
        return gs;
      }
      if (gs.final.step !== "answer") {
        return gs;
      }
      const playerId = getFinalPlayerId(gs);
      if (!playerId) {
        return gs;
      }
      const answers = answerFinal(gs.final.answers, playerId, ansText);
      const nextIndex = gs.final.currentPlayerIndex + 1;
      const finished = nextIndex >= gs.final.chosenPlayersId.length;
      return {
        ...gs,
        final: {
          ...gs.final,
          answers,
          step: finished ? "reveal" : "answer_ready",
          currentPlayerIndex: finished
            ? gs.final.currentPlayerIndex
            : nextIndex,
          timerEndsWhen: 0,
        },
      };
    });
  },
  syncFinalTimer() {
    updateState((gs) => {
      if (gs.stage !== "round_final" || !gs.final) {
        return gs;
      }
      if (gs.final.step !== "answer") {
        return gs;
      }
      const left = whatTimeLeft(gs.final.timerEndsWhen);
      if (left > 0) {
        return gs;
      }
      const playerId = getFinalPlayerId(gs);
      if (!playerId) {
        return gs;
      }
      const answers = answerFinal(gs.final.answers, playerId, "");
      const nextIndex = gs.final.currentPlayerIndex + 1;
      const finished = nextIndex >= gs.final.chosenPlayersId.length;
      return {
        ...gs,
        final: {
          ...gs.final,
          answers,
          step: finished ? "reveal" : "answer_ready",
          currentPlayerIndex: finished
            ? gs.final.currentPlayerIndex
            : nextIndex,
          timerEndsWhen: 0,
        },
      };
    });
  },
  finalApplyResults() {
    updateState((gs) => {
      if (gs.stage !== "round_final" || !gs.final) {
        return gs;
      }
      if (gs.final.step !== "reveal") {
        return gs;
      }
      const kit = gs.datasetId
        ? (datasetsById[gs.datasetId] as DatasetType | undefined)
        : undefined;
      if (!kit || !kit.final) {
        return gs;
      }
      const corAns = kit.final.answer;
      const players = [...gs.players];
      for (const now of gs.final.chosenPlayersId) {
        const pInd = findPlayerInd(players, now);
        if (pInd === -1) {
          continue;
        }
        const bet = getFinalBet(gs.final, now);
        if (bet == null) {
          continue;
        }
        const given = getFinalAns(gs.final, now) ?? "";
        const correct = checkAns(given, corAns);

        players[pInd] = {
          ...players[pInd],
          score: players[pInd].score + (correct ? bet : -bet),
        };
      }

      return { ...gs, players, final: { ...gs.final, step: "finished" } };
    });
  },
  finishFinal() {
    updateState((gs) => {
      if (gs.stage !== "round_final") return gs;
      return { ...gs, stage: "results" };
    });
  },
});
