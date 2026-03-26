import confetti from "canvas-confetti";
export function happyBurst() {
  void confetti({
    particleCount: 120,
    spread: 70,
    startVelocity: 45,
    origin: { x: 0.5, y: 0.9 },
  });
  void confetti({
    particleCount: 80,
    spread: 90,
    startVelocity: 35,
    origin: { x: 0.2, y: 0.9 },
  });
  void confetti({
    particleCount: 80,
    spread: 90,
    startVelocity: 35,
    origin: { x: 0.8, y: 0.9 },
  });
}
//Сделано ИИшкой
export function sadRain() {
  void confetti({
    particleCount: 100,
    angle: 90,
    spread: 100,
    startVelocity: 20,
    gravity: 1.5,
    ticks: 500,
    scalar: 0.6,
    drift: 0,
    colors: ["#6b7280", "#4b5563", "#9ca3af"],
    origin: {
      x: Math.random(),
      y: -0.05,
    },
  });
}
