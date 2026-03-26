type ThePageProps = {
  title: string;
  subtitle: string;
  buttonText: string;
  onConfirm: () => void;
};
export default function ThePage(props: ThePageProps) {
  const { title, subtitle, buttonText, onConfirm } = props;
  return (
    <div className="rounded-2xl border border-border bg-panel p-4">
      <div className="mb-2 text-lg font-semibold">{title}</div>
      <div className="rounded-2xl border border-border bg-subpanel p-3">
        <div className="text-sm opacity-subtext">Сейчас действует режим:</div>
        <div className="mt-1 text-xl font-semibold">{subtitle}</div>
        <div className="mt-2 text-sm opacity-subtext">
          Остальные игроки не смотрят на экран.
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded-2xl border border-border bg-sub-btn px-4 py-2 hover:bg-sub-btn-hover"
          onClick={onConfirm}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
