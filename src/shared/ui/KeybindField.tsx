import { coolPrettier } from "../utils/keyChecker";
type KeybindFieldProps = {
  label: string;
  func: () => void;
  disabled: boolean;
  error?: string | null;
  value: string | null;
  choosing: boolean;
};
export default function KeybindField({
  label,
  value,
  choosing,
  disabled,
  error,
  func,
}: KeybindFieldProps) {
  return (
    <div className="w-full">
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-panel-text">{label}</div>
          <div className="mt-2 text-base font-medium text-panel-text-secondary">
            {value ? `Клавиша: ${coolPrettier(value)}` : "Клавиша не выбрана"}
          </div>
        </div>
        <button
          type="button"
          disabled={disabled}
          onClick={func}
          className={`rounded-xl border border-border bg-transparent shrink-0 px-4 py-2 font-semibold text-control-btn hover:opacity-90 active:opacity-80 
    ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${choosing ? "border-primary" : ""}`}
        >
          {choosing ? "Нажмите клавишу" : "Выбрать"}
        </button>
      </div>
      {error ? (
        <div className="mt-2 text-sm font-medium text-danger">{error}</div>
      ) : null}
    </div>
  );
}
