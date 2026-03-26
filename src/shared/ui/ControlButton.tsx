import { type ReactNode } from "react";

type ControlButtonProps = {
  func: () => void;
  icon: ReactNode;
  className?: string;
};

export default function ControlButton({
  func,
  icon,
  className,
}: ControlButtonProps) {
  return (
    <button
      onClick={func}
      className={`flex items-center justify-center max-md:w-10 max-md:h-10 max-md:rounded-lg w-12 h-12 rounded-2xl backdrop-blur-md border-[color:var(--control-btn)] border text-control-btn ${className}`}
    >
      {icon}
    </button>
  );
}
