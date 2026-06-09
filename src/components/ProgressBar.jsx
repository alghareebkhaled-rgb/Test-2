'use client';

export default function ProgressBar({ current, total }) {
  return (
    <div className="flex items-center gap-3 px-5 mb-4">
      <div className="flex flex-1 gap-1">
        {Array.from({ length: total }, (_, i) => (
          <div
            key={i}
            className={`flex-1 h-1.5 rounded-full transition-colors duration-300 ${
              i < current  ? 'bg-brand-teal' :
              i === current ? 'bg-brand-blue' :
              'bg-navy-700'
            }`}
          />
        ))}
      </div>
      <span className="text-xs text-gray-400 font-semibold whitespace-nowrap">
        {current + 1} / {total}
      </span>
    </div>
  );
}
