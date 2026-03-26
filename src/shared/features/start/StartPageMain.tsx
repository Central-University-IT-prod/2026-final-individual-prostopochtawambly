import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import NicknameField from "../../ui/NicknameField";
import KeybindField from "../../ui/KeybindField";
import { isForbidden, isAlreadyUsed } from "../../utils/keyChecker";
import { useGameState, gameStore } from "../../../store/store";
import type { Player } from "../../../entities/player";

type Step = "names" | "keys";

function createArray<T>(n: number, value: T): Array<T> {
  return Array.from({ length: n }, () => value);
}

export default function StartPageMain() {
  const navigate = useNavigate();
  const gs = useGameState();
  const step: Step = gs.stage === "start_names" ? "names" : "keys";
  const playerCnt = gs.playerCount;
  const [names, setNames] = useState<string[]>(() =>
    gs.namesOfPlayers?.length ? gs.namesOfPlayers : createArray(playerCnt, ""),
  );

  const [keys, setKeys] = useState<(string | null)[]>(() =>
    gs.codesOfPlayers?.length
      ? gs.codesOfPlayers
      : createArray(playerCnt, null),
  );
  const [nameErrors, setNameErrors] = useState<(string | null)[]>(() =>
    createArray(playerCnt, null),
  );
  const [keyErrors, setKeyErrors] = useState<(string | null)[]>(() =>
    createArray(playerCnt, null),
  );
  const [choosingIndex, setChoosingIndex] = useState<number | null>(null);
  const lockedNames = step === "keys";
  useEffect(() => {
    if (gs.stage !== "start_names") {
      return;
    }
    const initN = gs.namesOfPlayers?.length
      ? gs.namesOfPlayers
      : createArray(playerCnt, "");
    setNames(initN);
    setNameErrors(createArray(playerCnt, null));
    const initC = gs.codesOfPlayers?.length
      ? gs.codesOfPlayers
      : createArray(playerCnt, null);
    setKeys(initC);
    setKeyErrors(createArray(playerCnt, null));
    setChoosingIndex(null);
  }, [playerCnt, gs.stage, gs.namesOfPlayers, gs.codesOfPlayers]);
  const playerLabels = useMemo(() => {
    if (step === "names") return names.map((_, i) => `Игрок ${i + 1}`);
    return names.map((n, i) => (n.trim() ? n.trim() : `Игрок ${i + 1}`));
  }, [names, step]);
  const allNamesCorrect = () => {
    const errorsOfNames: (string | null)[] = createArray(playerCnt, null);
    const fixed = names.map((n) => n.trim());
    for (let i = 0; i < playerCnt; i++) {
      if (!fixed[i]) {
        errorsOfNames[i] = "Имя не должно быть пустым";
      } else if (fixed[i].length > 24) {
        errorsOfNames[i] = "Кажется, ваше имя слишком длинное";
      }
    }
    const lower = fixed.map((n) => n.toLowerCase());
    for (let i = 0; i < playerCnt; i++) {
      if (!fixed[i]) {
        continue;
      }
      const duplicates = lower.filter((x) => x === lower[i]).length;
      if (duplicates > 1) {
        errorsOfNames[i] = "Имена должны быть разными";
      }
    }
    setNameErrors(errorsOfNames);
    return errorsOfNames.every((e) => e === null);
  };
  const validateKeys = () => {
    const errorsOfKeys: (string | null)[] = createArray(playerCnt, null);
    for (let i = 0; i < playerCnt; i++) {
      if (!keys[i]) {
        errorsOfKeys[i] = "Нужно выбрать клавишу";
      } else if (isForbidden(keys[i]!)) {
        errorsOfKeys[i] = "Эта клавиша запрещена (Tab/Esc/F5/F12)";
      } else if (
        isAlreadyUsed(
          keys[i]!,
          keys.filter((_, idx) => idx !== i),
        )
      ) {
        errorsOfKeys[i] = "Эта клавиша уже занята другим игроком";
      }
    }
    setKeyErrors(errorsOfKeys);
    return errorsOfKeys.every((e) => e === null);
  };
  useEffect(() => {
    if (choosingIndex === null) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      e.preventDefault();
      const code = e.code;
      setKeyErrors((prev) => {
        const copy = [...prev];
        copy[choosingIndex] = null;
        return copy;
      });
      if (isForbidden(code)) {
        setKeyErrors((prev) => {
          const copy = [...prev];
          copy[choosingIndex] = "Эта клавиша запрещена (Tab/Esc/F5/F12)";
          return copy;
        });
        return;
      }
      if (
        isAlreadyUsed(
          code,
          keys.filter((_: string | null, idx: number) => idx !== choosingIndex),
        )
      ) {
        setKeyErrors((prev) => {
          const copy = [...prev];
          copy[choosingIndex] = "Эта клавиша уже занята другим игроком";
          return copy;
        });
        return;
      }
      setKeys((prev) => {
        const copy = [...prev];
        copy[choosingIndex] = code;
        return copy;
      });
      gameStore.setCodesOfPlayers(choosingIndex, code);
      setChoosingIndex(null);
    };
    window.addEventListener("keydown", onKeyDown, { capture: true });
    return () =>
      window.removeEventListener("keydown", onKeyDown, {
        capture: true,
      } as AddEventListenerOptions);
  }, [keys, choosingIndex]);
  const everythingChosen = keys.every((k) => !!k);
  const isPossible = everythingChosen && keyErrors.every((e) => e === null);

  const THEGAMEHASSTARTED = () => {
    if (step === "names") {
      if (!allNamesCorrect()) {
        return;
      }
      const fixed = names.map((n) => n.trim());
      setNames(fixed);
      gameStore.setNamesOfPlayers(fixed);
      gameStore.setStage("start_keys");
      return;
    }
    if (!validateKeys()) {
      return;
    }
    const players: Player[] = names.map((n, i) => ({
      id: crypto.randomUUID(),
      name: n.trim(),
      key: keys[i]!,
      score: 0,
    }));
    gameStore.setPlayers(players);
    navigate("/select-dataset");
  };
  const disabled = step === "keys" ? !isPossible : false;
  return (
    <div className="flex items-center justify-center max-md:px-2 px-4 py-4 min-h-screen">
      <div className="rounded-2xl w-full border border-border bg-panel p-10 max-md:p-8 shadow-lg max-w-xl">
        <h1 className="text-panel-header text-4xl font-extrabold">
          Готовы к игре?
        </h1>
        <p className="mt-4 text-panel-text-secondary text-base">
          {step === "names" ? "Введите ваши имена" : "Выберите клавиши ответа"}
        </p>
        <div
          className="mt-8 space-y-5 overflow-y-auto max-h-72   scrollbar-thin
    scrollbar-track-transparent
    scrollbar-thumb-border
    hover:scrollbar-thumb-primary
    scrollbar-thumb-rounded-full"
        >
          {step === "names"
            ? names.map((name, idx) => (
                <NicknameField
                  key={idx}
                  label={`Игрок ${idx + 1}`}
                  value={name}
                  func={(v) => {
                    setNames((prev) => {
                      const copy = [...prev];
                      copy[idx] = v;
                      return copy;
                    });
                    setNameErrors((prev) => {
                      const copy = [...prev];
                      copy[idx] = null;
                      return copy;
                    });
                  }}
                  placeholder={`Например: Игрок ${idx + 1}`}
                  disabled={lockedNames}
                  error={nameErrors[idx]}
                />
              ))
            : keys.map((key, idx) => (
                <KeybindField
                  key={idx}
                  label={playerLabels[idx]}
                  value={key}
                  choosing={choosingIndex === idx}
                  disabled={choosingIndex !== null && choosingIndex !== idx}
                  error={keyErrors[idx]}
                  func={() => {
                    setChoosingIndex(idx);
                    setKeyErrors((prev) => {
                      const copy = [...prev];
                      copy[idx] = null;
                      return copy;
                    });
                  }}
                />
              ))}
        </div>
        <button
          onClick={THEGAMEHASSTARTED}
          disabled={disabled}
          className={`mt-10 w-full rounded-xl px-4 py-4 font-semibold text-lg transition 
           ${disabled ? "cursor-not-allowed bg-border text-panel-text-secondary border-border opacity-50" : "border-btn-border bg-btn text-btn-text hover:opacity-90 active:opacity-80"}`}
        >
          {step === "names" ? "Подтвердить" : "Начать игру"}
        </button>
      </div>
    </div>
  );
}
