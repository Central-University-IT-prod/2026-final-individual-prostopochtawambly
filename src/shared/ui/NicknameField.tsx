import { useId } from "react";

type NicknameFieldProps = {
  label: string;
  func: (next: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string | null;
  value: string;
};
export default function NicknameField({
  label,
  func,
  placeholder,
  disabled,
  error,
  value,
}: NicknameFieldProps) {
  const id = useId();
  return (
    <div className="w-full">
      <label
        className="text-sm font-semibold text-panel-text block"
        htmlFor={id}
      >
        {label}
      </label>
      <input
        id={id}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) => func(e.target.value)}
        className={`mt-2 w-full rounded-lg
      border px-4 py-2 text-panel-text outline-none bg-transparent placeholder:text-panel-text-secondary 
      ${error ? "border-danger focus:border-danger" : "border-border focus:border-primary"} ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
      />
      {error ? (
        <div className="mt-2 text-sm font-medium text-danger">{error}</div>
      ) : null}
    </div>
  );
}
