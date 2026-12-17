"use client";

interface LessonSummaryProps {
  stars: 1 | 2 | 3;
  title: string;
  onContinue: () => void;
}

const MESSAGES: Record<1 | 2 | 3, string> = {
  3: "Flawless! You nailed every answer.",
  2: "Great job! Just a couple of tweaks.",
  1: "Nice work! Keep practising to improve.",
};

export function LessonSummary({ stars, title, onContinue }: LessonSummaryProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-7 px-8">
      <div
        className="flex gap-3 rounded-full px-6 py-4"
        style={{
          background: "radial-gradient(ellipse at center, hsl(258 80% 40% / 0.35), transparent 70%)",
        }}
      >
        {[1, 2, 3].map((i) => (
          <svg
            key={i}
            xmlns="http://www.w3.org/2000/svg"
            width="52"
            height="52"
            viewBox="0 0 24 24"
            fill={i <= stars ? "hsl(45 95% 60%)" : "none"}
            stroke={i <= stars ? "hsl(45 95% 60%)" : "rgba(255,255,255,0.25)"}
            strokeWidth="1.5"
            strokeLinejoin="round"
            className="ac-star-pop"
            style={{
              animationDelay: `${i * 0.18}s`,
              filter: i <= stars ? "drop-shadow(0 0 10px hsl(45 95% 60% / 0.55))" : undefined,
            }}
          >
            <polygon points="12 2 15 9 22 9 16.5 13.5 18.5 21 12 16.5 5.5 21 7.5 13.5 2 9 9 9" />
          </svg>
        ))}
      </div>
      <div className="text-center ac-fade-up" style={{ animationDelay: "0.7s" }}>
        <h2 className="text-white text-2xl font-bold mb-1">Lesson Complete!</h2>
        <p className="text-white/70 text-sm mb-1">{MESSAGES[stars]}</p>
        <p className="text-white/40 text-xs">{title}</p>
      </div>
      <button
        onClick={onContinue}
        className="w-full max-w-[420px] rounded-2xl py-4 text-white font-semibold active:scale-[0.98] transition-transform ac-fade-up"
        style={{
          background: "linear-gradient(145deg, hsl(258 90% 66%), hsl(262 80% 54%))",
          boxShadow: "0 8px 24px hsl(258 90% 66% / 0.35)",
          animationDelay: "0.85s",
        }}
      >
        Continue
      </button>
    </div>
  );
}
