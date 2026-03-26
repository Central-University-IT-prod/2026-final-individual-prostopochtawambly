import ControlButton from "./ControlButton";
import { Moon, Sun, House, Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { gameStore } from "../../store/store";
import ConfirmModal from "./ConfirmModal";
type Theme = "light" | "dark";
export default function GlobalControls() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("theme") as Theme | null;
    if (saved === "dark" || saved === "light") return saved;
    return (document.documentElement.dataset.theme as Theme) || "dark";
  });
  const navigate = useNavigate();
  const [isOpened, setIsOpened] = useState(false);
  function confirmedExit() {
    gameStore.reset();
    setIsOpened(false);
    navigate("/", { replace: true });
  }
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = localStorage.getItem("soundEnabled");
    return saved !== "false";
  });
  useEffect(() => {
    localStorage.setItem("soundEnabled", String(soundEnabled));
  }, [soundEnabled]);
  return (
    <header className="max-md:w-full max-md:static flex-col max-md:items-center max-md:p-4 fixed top-4 left-4 z-50 flex gap-4">
      <ControlButton
        func={() => setTheme(theme === "light" ? "dark" : "light")}
        icon={theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
      />
      <ControlButton
        func={() => setIsOpened(true)}
        icon={<House size={20} />}
      />
      <ConfirmModal
        open={isOpened}
        title="Вы уверены, что хотите вернуться на главную?"
        desc="Вы потеряете весь игровой прогресс"
        confirmFunc={confirmedExit}
        cancelFunc={() => setIsOpened(false)}
      />
      <ControlButton
        func={() => setSoundEnabled((prev) => !prev)}
        icon={soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
      />
    </header>
  );
}
