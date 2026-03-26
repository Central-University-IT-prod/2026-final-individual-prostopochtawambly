import { useEffect, useMemo, useRef } from "react";
import correctUrl from "../../assets/correctAns.mp3";
import wrongUrl from "../../assets/wrongAns.mp3";
import finishingUrl from "../../assets/finishing.mp3";
//Написано частично ИИ
type SfxName = "correct" | "wrong" | "finishing";

type SfxOptions = {
  enabled: boolean;
  volume: number;
};

export function useSound(opts: SfxOptions) {
  const { enabled, volume } = opts;

  const audios = useMemo(() => {
    return {
      correct: new Audio(correctUrl),
      wrong: new Audio(wrongUrl),
      finishing: new Audio(finishingUrl),
    } satisfies Record<SfxName, HTMLAudioElement>;
  }, []);

  const unlockedRef = useRef(false);

  useEffect(() => {
    (Object.keys(audios) as SfxName[]).forEach((k) => {
      audios[k].volume = volume;
      audios[k].preload = "auto";
    });
  }, [audios, volume]);

  const unlock = async () => {
    if (unlockedRef.current) return;
    unlockedRef.current = true;

    try {
      const a = audios.correct;
      const prevVol = a.volume;
      a.volume = 0;
      await a.play();
      a.pause();
      a.currentTime = 0;
      a.volume = prevVol;
    } catch {
      console.warn("Невозможно проиграть звук");
    }
  };

  const play = async (name: SfxName) => {
    const globalEnabled = localStorage.getItem("soundEnabled");
    if (!enabled) {
      return;
    }
    if (globalEnabled === "false") {
      return;
    }
    const a = audios[name];
    try {
      a.pause();
      a.currentTime = 0;
      await a.play();
    } catch {
      console.warn("Невозможно проиграть");
    }
  };

  return { play, unlock };
}
