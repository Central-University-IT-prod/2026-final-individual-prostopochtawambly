import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
export function useCountUp(target: number, times: number) {
  const [val, setVal] = useState(0);
  const rafRef = useRef<number | null>(null);
  useEffect(() => {
    if (!Number.isFinite(target)) {
      return;
    }
    const start = performance.now();
    const to = Math.max(0, Math.floor(target));
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
    }
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - start) / times));
      setVal(Math.round(to * p));
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [target, times]);
  return val;
}
export function fireworkBurst(x: number, y: number, particleCount = 100) {
  confetti({
    particleCount,
    spread: 70,
    startVelocity: 55,
    gravity: 1.0,
    ticks: 250,
    origin: { x, y },
  });
}
export function fireworksShow() {
  const end = Date.now() + 1500;
  const interval = window.setInterval(() => {
    const timeLeft = end - Date.now();
    if (timeLeft <= 0) {
      window.clearInterval(interval);
      return;
    }
    fireworkBurst(Math.random() * 0.8 + 0.1, Math.random() * 0.35 + 0.1, 90);
  }, 160);
}
