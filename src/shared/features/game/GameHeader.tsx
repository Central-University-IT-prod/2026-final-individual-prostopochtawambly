import { useGameState, gameStore } from "../../../store/store";
import { ArrowBigLeft, ArrowBigRight} from "lucide-react"
export default function GameHeader() {
  const gs = useGameState();

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-panel px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="text-lg font-semibold text-panel-header">
            Своя игра
          </div>
          <div className="text-sm opacity-subtext">
            Раунд: <span className="font-medium opacity-100">{gs.round}</span>
          </div>
          <div className="text-sm opacity-subtext">
            Dataset:{" "}
            <span className="font-medium text-panel-text !opacity-100">
              {String(gs.datasetId)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-xl border border-border bg-sub-btn px-3 py-2 text-sm hover:bg-sub-btn-hover"
            onClick={() => {
              gameStore.toggleDevMode();
            }}
          >
            DevMode: {gs.devMode ? "ON" : "OFF"}
          </button>
        </div>
        {gs.devMode && (
          <>
            <button
              type="button"
              className="rounded-xl border border-border bg-sub-btn px-3 py-2 text-sm hover:bg-sub-btn-hover flex gap-2"
              onClick={() => gameStore.devPrevRound()}
            >
              <ArrowBigLeft />{` Раунд`}
            </button>

            <button
              type="button"
              className="rounded-xl border border-border bg-sub-btn px-3 py-2 text-sm hover:bg-sub-btn-hover flex gap-2"
              onClick={() => gameStore.devNextRound()}
            >
              {`Раунд `}<ArrowBigRight/>
            </button>

            <button
              type="button"
              className="rounded-xl border border-border bg-sub-btn px-3 py-2 text-sm hover:bg-sub-btn-hover"
              onClick={() => gameStore.setStage("results")}
            >
              Результаты
            </button>
          </>
        )}
      </div>
    </>
  );
}
