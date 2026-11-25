"use client";

import "~/blucks/components/loader.css";
import { cn } from "~/style/utils";
import { useBrucksLabels } from "~/ui/lib/labels";

type LoaderProps = {
  isOpen: boolean;
  /** Tailwind text color utilities, e.g. "text-cyan-400" */
  className?: string;
  /** Center the loader over a full-page overlay */
  fullScreen?: boolean;
  /** With fullScreen, skip the dimmed backdrop so the page shows through */
  transparentBg?: boolean;
  /** What screen readers announce; the `loading` label if left out */
  label?: string;
  /** Makes the wrapper a keyboard-accessible button you can click */
  onClick?: () => void;
};

function Loader({ isOpen, className, fullScreen, transparentBg, label, onClick }: LoaderProps) {
  const labels = useBrucksLabels();
  if (!isOpen) return null;

  const backdropClassName = !transparentBg ? "bg-black/50" : null;
  const wrapperClassName = fullScreen
    ? cn("fixed inset-0 z-loader flex items-center justify-center", backdropClassName)
    : undefined;

  const bars = <span className={`loader ${className ?? ""}`.trim()} />;

  const status = (
    <span role="status" aria-live="polite" className="sr-only">
      {label ?? labels.loading}
    </span>
  );

  return onClick ? (
    <button type="button" onClick={onClick} className={wrapperClassName}>
      {bars}
      {status}
    </button>
  ) : (
    <div className={wrapperClassName}>
      {bars}
      {status}
    </div>
  );
}

export { Loader };
