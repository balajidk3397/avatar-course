"use client";

interface LessonHeaderProps {
  onClose: () => void;
  turnLabel: string;
  /** Question progress: `current` is the 0-based index of the active question. */
  progress?: { current: number; total: number; complete?: boolean };
}

function ProgressBar({ current, total, complete }: { current: number; total: number; complete?: boolean }) {
  return (
    <div
      className="flex items-center gap-1.5"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={complete ? total : current}
      aria-label={`Question ${Math.min(current + 1, total)} of ${total}`}
    >
      {Array.from({ length: total }, (_, i) => {
        const done = complete || i < current;
        const active = !complete && i === current;
        return (
          <span
            key={i}
            className="h-1.5 w-8 rounded-full transition-colors duration-300"
            style={{ background: done ? "#FBBF24" : active ? "#8B5CF6" : "#2A2C36" }}
          />
        );
      })}
    </div>
  );
}

export function LessonHeader({ onClose, turnLabel, progress }: LessonHeaderProps) {
  return (
    <div className="flex items-center justify-between px-5 pt-6 pb-2">
      <button
        onClick={onClose}
        className="w-10 h-10 flex items-center justify-center text-white active:opacity-70"
        aria-label="Close"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
      {progress ? (
        <ProgressBar current={progress.current} total={progress.total} complete={progress.complete} />
      ) : (
        <span className="text-white/50 text-sm font-medium">{turnLabel}</span>
      )}
      <div className="w-10 h-10" />
    </div>
  );
}
