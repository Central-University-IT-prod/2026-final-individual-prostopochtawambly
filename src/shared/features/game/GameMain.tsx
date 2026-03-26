import { useGameState } from "../../../store/store";
import ErrorState from "../../ui/ErrorState";
import GameHeader from "./GameHeader";
import PlayersBar from "./PlayersBar";
import RoundIntro from "./screens/RoundIntro";
import BoardScreen from "./screens/BoardScreen";
import QuestionScreen from "./screens/QuestionScreen";
import CatScreen from "./screens/CatScreen";
import AuctionScreen from "./screens/AuctionScreen";
import RoundEndScreen from "./screens/RoundEndScreen";
export default function GameMain() {
  const gs = useGameState();
  const ready = gs.players && gs.players.length > 0;
  if (!ready) {
    return (
      <ErrorState message="Игра не настроена, перейдите на главную и начните заново" />
    );
  }
  return (
    <div className="min-h-screen p-4">
      <div className="mx-auto max-w-6xl space-y-4">
        <GameHeader />
        <PlayersBar />
        {gs.stage === "round_intro" && <RoundIntro />}
        {gs.stage === "round_is" && <BoardScreen />}
        {gs.stage === "question" && <QuestionScreen />}
        {gs.stage === "cat" && <CatScreen />}
        {gs.stage === "auction" && <AuctionScreen />}
        {gs.stage === "round_end" && <RoundEndScreen />}
      </div>
    </div>
  );
}
