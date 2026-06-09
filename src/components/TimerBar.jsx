'use client';

const TOTAL = 15;

export default function TimerBar({ timeLeft, totalTime = TOTAL }) {
  const pct      = (timeLeft / totalTime) * 100;
  const isLow    = timeLeft <= 5;
  const isMid    = timeLeft <= 9 && timeLeft > 5;

  const barColor  = isLow ? '#EF4444' : isMid ? '#FBBF24' : '#34D399';
  const textColor = isLow ? '#EF4444' : isMid ? '#FBBF24' : '#34D399';

  return (
    <div className="flex items-center gap-3 px-5 mb-3">
      <div className="flex-1 h-2 rounded-full bg-navy-700 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-900 ease-linear"
          style={{ width: `${pct}%`, backgroundColor: barColor }}
        />
      </div>
      <span
        className="text-sm font-bold w-8 text-right tabular-nums transition-colors duration-300"
        style={{ color: textColor }}
      >
        {timeLeft}s
      </span>
    </div>
  );
}
