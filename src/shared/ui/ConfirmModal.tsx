import { useEffect, useRef } from "react";

type ConfirmModalProps = {
  open: boolean;
  title: string;
  desc?: string;
  confirmText?: string;
  cancelText?: string;
  confirmFunc: () => void;
  cancelFunc: () => void;
};

export default function ConfirmModal({
  open,
  title,
  desc,
  confirmText = "Да",
  cancelText = "Нет",
  confirmFunc,
  cancelFunc,
}: ConfirmModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (!open) {
      return;
    }
    cancelBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        cancelFunc();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, cancelFunc]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="p-4 fixed inset-0 z-[999] flex items-center justify-center bg-black/50"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          cancelFunc();
        }
      }}
      aria-modal="true"
      role="dialog"
    >
      <div
        ref={panelRef}
        className="bg-panel p-4 shadow-2xl w-full max-w-md rounded-2xl border border-border"
      >
        <h2 className="text-lg font-semibold text-panel-text">{title}</h2>
        {desc ? (
          <p className="mt-2 text-sm text-panel-text-secondary">
            {desc}
          </p>
        ) : null}
        <div className="mt-4 flex justify-end gap-4">
          <button
            ref={cancelBtnRef}
            onClick={cancelFunc}
            className="rounded-xl border border-border px-4 py-2 text-sm text-panel-text hover:bg-sub-btn-hover"
          >
            {cancelText}
          </button>

          <button
            onClick={confirmFunc}
            className="rounded-xl px-4 py-2 text-sm text-white bg-danger-btn hover:bg-danger-btn-hover"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
