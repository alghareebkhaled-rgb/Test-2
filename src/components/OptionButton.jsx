'use client';

const LETTERS = ['A', 'B', 'C', 'D'];

const STATE_STYLES = {
  idle:    { wrapper: 'bg-navy-700 border-navy-600 hover:border-brand-blue hover:bg-navy-800',  letter: 'bg-navy-600', text: 'text-white',       icon: null },
  correct: { wrapper: 'bg-[#16532D] border-brand-teal scale-[1.02]',                           letter: 'bg-brand-teal', text: 'text-brand-teal', icon: '✓'  },
  wrong:   { wrapper: 'bg-[#5B1A1A] border-brand-red scale-[0.98]',                            letter: 'bg-brand-red',  text: 'text-brand-red',  icon: '✗'  },
};

export default function OptionButton({ option, index, onPress, state = 'idle', disabled }) {
  const s = STATE_STYLES[state] ?? STATE_STYLES.idle;

  return (
    <button
      onClick={() => !disabled && onPress(option)}
      disabled={disabled}
      className={`
        w-full flex items-center gap-3 p-4 rounded-2xl border-2
        transition-all duration-200 text-left
        ${s.wrapper}
        ${disabled && state === 'idle' ? 'opacity-60' : ''}
      `}
    >
      {/* Letter badge */}
      <span className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm ${s.letter}`}>
        {LETTERS[index]}
      </span>

      {/* Option text */}
      <span className={`flex-1 text-[15px] font-medium leading-snug ${s.text}`}>
        {option}
      </span>

      {/* Feedback icon */}
      {s.icon && (
        <span className={`text-lg font-bold ${s.text}`}>{s.icon}</span>
      )}
    </button>
  );
}
