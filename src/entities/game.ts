import type { Board } from "./board";
import type { Player } from "./player";

type GameStage =
  | "begins"
  | "start_names"
  | "start_keys"
  | "dataset_select"
  | "round_intro"
  | "round_is"
  | "question"
  | "cat"
  | "auction"
  | "round_end"
  | "round_final"
  | "results";
type ActiveQuestion = {
  themeInd: number;
  cellId: string;
  cellInd: number;

  questionId: string;
  openedBy: string;

  startPrice: number;

  timerEndsWhen: number;
  capturedFrom: string | null;

  theme: string;
  attemptedBy: string[];
};
type ActiveCat = {
  cellId: string;
  themeInd: number;
  cellInd: number;

  openedById: string;
  toWhomId: string | null;
  bet: number | null;

  catQuestionId: string;
  catText: string;
  catAnswer: string;

  catThemeTitle: string;
  state: "choose_someone" | "make_bet" | "answer";
};
type ActiveAuction = {
  cellId: string;
  themeInd: number;
  cellInd: number;

  openedById: string;
  questionId: string;
  startPrice: number;

  timerEndsWhen: number;
  state: "betting" | "answer";

  currentBetterIndex: number;
  bets: { playerId: string; bet: number }[];

  winnerId: string | null;
  winnerBet: number | null;
};
type ActiveFinal = {
  chosenPlayersId: string[];
  theme: string;
  step:
    | "intro"
    | "ready"
    | "bet"
    | "answer_ready"
    | "answer"
    | "reveal"
    | "finished";
  currentPlayerIndex: number;
  bets: { playerId: string; bet: number }[];
  answers: { playerId: string; answer: string }[];
  timerEndsWhen: number;
};
export type GameState = {
  stage: GameStage;
  players: Player[];
  round: 1 | 2;
  whoChooseId: string;
  playerCount: number;
  datasetId: string | null;
  board: Board;
  active: ActiveQuestion | null;
  cat: ActiveCat | null;
  auction: ActiveAuction | null;
  final: ActiveFinal | null;
  devMode: boolean;
  namesOfPlayers: string[];
  codesOfPlayers: (string | null)[];
  feedbackFx: null | { id: string; kind: "happy" | "sad" };
};
