import { useGameState, gameStore } from "../../../../store/store";
function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function BoardScreen() {
  const gs = useGameState();

  return (
    <div className="rounded-2xl border border-border bg-panel p-4 max-md:p-2">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="text-lg font-semibold">Доска</div>
      </div>
      <div className="overflow-x-auto">
        <div>
          <div className="grid grid-cols-6 gap-2">
            {gs.board.themes.map((th) => (
              <div
                key={th.id}
                className="rounded-2xl border border-border bg-subpanel p-3 text-center font-semibold text-panel-header max-md:text-xs break-words"
              >
                {th.title}
              </div>
            ))}
          </div>

          <div className="mt-2 grid grid-cols-6 gap-2">
            {gs.board.themes.map((th, ti) => (
              <div key={th.id} className="space-y-2">
                {th.cells.map((cell, ci) => {
                  const disabled = cell.status !== "available";
                  const showType = gs.devMode ? cell.type : null;

                  return (
                    <button
                      key={cell.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => gameStore.openCell(ti, ci)}
                      className={cx(
                        "w-full rounded-2xl border border-border p-3 text-center font-semibold transition",
                        disabled
                          ? "opacity-disabled cursor-not-allowed"
                          : "bg-subpanel",
                      )}
                      title={gs.devMode ? `type=${cell.type}` : undefined}
                    >
                      <div className="text-xl">{cell.price}</div>
                      {showType && (
                        <div className="mt-1 text-xs opacity-subtext">
                          {showType === "def"
                            ? "обычный"
                            : showType === "cat"
                              ? "кот в мешке"
                              : "аукцион"}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 text-xs opacity-subtext">
        Подсказка: чтобы ответить, нажмите на карточку
      </div>
    </div>
  );
}
