type SimpleCounterProps = {
  value: number;
  onChange: (next: number) => void;
};

export default function SimpleCounter({ value, onChange }: SimpleCounterProps) {
  return (
    <div className="flex justify-between items-center gap-4 mt-6">
      <div className="text-panel-text-secondary text-sm max-md:text-xs">
        Количество игроков
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange(value - 1)}
          disabled={value <= 2}
          className={`w-12 h-12 max-md:w-8 max-md:h-8 rounded-lg border border-border bg-transparent px-3 py-1 text-panel-text hover:opacity-90 active:opacity-80 
            ${value <= 2 ? "cursor-not-allowed opacity-50" : ""}`}
        >
          -
        </button>
        <div className="w-16 h-16 max-md:w-12 max-md:h-12 rounded-xl border border-border bg-bg flex items-center justify-center shadow-inner">
          <div className="text-panel-header max-md:text-2xl text-4xl font-extrabold tabular-nums">
            {value}
          </div>
        </div>
        <button
          onClick={() => onChange(value + 1)}
          disabled={value >= 7}
          className={`w-12 h-12 max-md:w-8 max-md:h-8  rounded-lg border border-border bg-transparent px-3 py-1 text-panel-text hover:opacity-90 active:opacity-80 
            ${value >= 7 ? "cursor-not-allowed opacity-50" : ""}`}
        >
          +
        </button>
      </div>
    </div>
  );
}
