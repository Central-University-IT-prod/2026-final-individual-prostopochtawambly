import { useSyncExternalStore } from "react";
import type { GameState } from "../../entities/game";
import type { Board } from "../../entities/board";

export const FINAL_TIME = 60;
export const QUESTION_TIME = 30;
export const STORAGE_KEY = "gameState";

export function getRoundKey(round: 1 | 2) {
  return round === 1 ? "round1" : "round2";
}
export function useGameState() {
  return useSyncExternalStore(subscribe, getState);
}

export const gameStore = {
  getState: () => state,
} as any;

function jsonParseSafe<T>(str: string | null): T | null {
  if (!str) {
    return null;
  }
  try {
    return JSON.parse(str) as T;
  } catch {
    return null;
  }
}

export function defaultBoard(round: 1 | 2): Board {
  return { themes: [], round };
}

export function defaultState(): GameState {
  return {
    stage: "begins",
    players: [],
    round: 1,
    whoChooseId: "",
    playerCount: 3,
    datasetId: null,
    board: defaultBoard(1),
    active: null,
    cat: null,
    auction: null,
    final: null,
    devMode: false,
    namesOfPlayers: [],
    codesOfPlayers: [],
  };
}

function loadState(): GameState {
  const stored = jsonParseSafe<GameState>(localStorage.getItem(STORAGE_KEY));
  if (!stored) {
    return defaultState();
  }
  if (!stored.playerCount) {
    stored.playerCount = stored.players.length || 3;
  }
  return stored;
}

let state: GameState = loadState();
const listeners = new Set<() => void>();

function init() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  listeners.forEach((l) => l());
}

function updateState(updater: (prev: GameState) => GameState) {
  state = updater(state);
  init();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getState() {
  return state;
}

export { updateState };