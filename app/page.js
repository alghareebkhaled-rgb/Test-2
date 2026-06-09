'use client';

import { useRouter } from 'next/navigation';
import { useQuiz } from '../src/context/QuizContext';

const CATEGORIES = [
  { id: 'All',        label: '🌍 All',        color: '#4F8EF7' },
  { id: 'GCC',        label: '🏜️ GCC',        color: '#F59E0B' },
  { id: 'Arab World', label: '🕌 Arab World', color: '#A78BFA' },
  { id: 'Global',     label: '✈️ Global',     color: '#34D399' },
];

export default function HomePage() {
  const router        = useRouter();
  const { state, dispatch } = useQuiz();

  function handleStart() {
    dispatch({ type: 'START_GAME' });
    router.push('/quiz');
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md flex flex-col gap-6">

        {/* Header */}
        <div className="text-center animate-pop-in">
          <div className="text-7xl mb-3">🌐</div>
          <h1 className="text-4xl font-extrabold tracking-wide text-white">Country Quiz</h1>
          <p className="text-gray-400 mt-2 text-sm tracking-wide">Test your world knowledge</p>
        </div>

        {/* Stats badge */}
        <div className="flex justify-center">
          <div className="bg-navy-700 border border-navy-600 rounded-full px-5 py-2 text-xs text-gray-400 font-medium">
            35 Questions &nbsp;•&nbsp; 4 Categories &nbsp;•&nbsp; 15s Timer
          </div>
        </div>

        {/* Category selector */}
        <div className="flex flex-col gap-3 animate-fade-up">
          <p className="text-[11px] font-bold tracking-[2px] text-gray-500 uppercase">Select Category</p>
          <div className="grid grid-cols-2 gap-3">
            {CATEGORIES.map(cat => {
              const active = state.category === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => dispatch({ type: 'SET_CATEGORY', payload: cat.id })}
                  className="flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all duration-200 font-semibold text-sm"
                  style={{
                    borderColor:     active ? cat.color : '#2D3F6E',
                    backgroundColor: active ? cat.color + '22' : '#1E2D5A',
                    color:           active ? cat.color : '#ffffff',
                  }}
                >
                  <span>{cat.label}</span>
                  {active && <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={handleStart}
            className="w-full py-5 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold text-lg tracking-wide shadow-lg hover:from-blue-400 hover:to-blue-600 transition-all duration-200 active:scale-[0.98] animate-pulse-glow"
          >
            ▶ &nbsp; Start Game
          </button>
          <button
            onClick={() => router.push('/leaderboard')}
            className="w-full py-4 rounded-2xl border-2 border-navy-600 bg-navy-700 text-white font-semibold text-base hover:border-brand-blue transition-all duration-200"
          >
            🏆 &nbsp; Leaderboard
          </button>
        </div>

        {/* How to play */}
        <div className="bg-navy-800 border border-navy-700 rounded-2xl p-4 flex flex-col gap-2">
          <p className="text-[11px] font-bold tracking-[2px] text-gray-500 uppercase mb-1">How to Play</p>
          {[
            ['🎯', '10 random questions per game'],
            ['⏱', '15 seconds per question'],
            ['⚡', '+10 pts correct  •  +5 speed bonus'],
          ].map(([icon, text]) => (
            <div key={text} className="flex items-center gap-3">
              <span className="text-base w-6 text-center">{icon}</span>
              <span className="text-sm text-gray-300 font-medium">{text}</span>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
