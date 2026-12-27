import type { ReactNode, Ref } from "react";

/** Full-screen black viewer; open it with showModal() on the ref. */
export function Lightbox({
  ref,
  label,
  onMove,
  onClose,
  children,
}: {
  ref: Ref<HTMLDialogElement>;
  label: string;
  onMove: (step: number) => void;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onKeyDown={(e) => {
        // In a focused video these keys seek instead.
        if (e.target instanceof HTMLVideoElement) return;
        if (e.key === "ArrowLeft") onMove(-1);
        if (e.key === "ArrowRight") onMove(1);
      }}
      className="lightbox m-0 h-dvh max-h-none w-full max-w-none bg-black p-3 text-ivory backdrop:bg-black open:flex open:flex-col sm:p-5"
    >
      <div className="relative min-h-0 grow">{children}</div>
      <div className="flex justify-center gap-2 pt-3 sm:gap-4">
        <button type="button" className="btn btn-gold" onClick={() => onMove(-1)}>
          Previous
        </button>
        <button type="button" className="btn btn-gold" onClick={() => onMove(1)}>
          Next
        </button>
        <button
          type="button"
          className="btn btn-outline"
          onClick={(e) => e.currentTarget.closest("dialog")?.close()}
        >
          Close
        </button>
      </div>
    </dialog>
  );
}
