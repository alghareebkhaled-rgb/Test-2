'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getLeaderboard, clearLeaderboard } from '../../src/utils/storage';

const MEDALS    = { 0: '🥇', 1: '🥈', 2: '🥉' };
const CAT_COLORS = {
  GCC:          '#F59E0B',
  'Arab World': '#A78BFA',
  Global:       '#34D399',
  All:          '#4F8EF7',
};

export default function LeaderboardPage() {
  const router          = useRouter();
  const [entries, setEntries] = useState([]);
  const [loaded, setLoaded]   = useState(false);

  useEffect(() => {
    setEntries(getLeaderboard());
    setLoaded(true);
  }, []);

  function handleClear() {
    if (confirm('Delete all scores?')) {
      clearLeaderboard();
      setEntries([]);
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center py-4 px-4">
      <div className="w-full max-w-md flex flex-col gap-4">

        {/* Header */}
        <div className="flex items-center justify-between py-2">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-xl bg-navy-700 flex items-center justify-center text-white font-semibold text-lg hover:bg-navy-600 transition-colors"
          >
            ←
          </button>
          <h1 className="text-xl font-extrabold text-white">Leaderboard</h1>
          {entries.length > 0 ? (
            <button
              onClick={handleClear}
              className="px-3 py-1.5 rounded-lg border border-brand-red text-brand-red text-xs font-semibold hover:bg-red-950 transition-colors"
            >
              Clear
            </button>
          ) : <div className="w-16" />}
        </div>

        {/* Entries */}
        {loaded && entries.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <span className="text-6xl">🏆</span>
            <p className="text-xl font-bold text-white">No scores yet</p>
            <p className="text-gray-400 text-sm">Play a game to see your scores here</p>
            <button
              onClick={() => router.push('/')}
              className="mt-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold"
            >
              Play Now
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 pb-8">
            {entries.map((entry, i) => {
              const catColor = CAT_COLORS[entry.category] || '#4F8EF7';
              const isFirst  = i === 0;
              return (
                <div
                  key={i}
                  className="flex items-center gap-4 rounded-2xl border p-4 animate-fade-up"
                  style={{
                    backgroundColor: isFirst ? '#1A1A0D' : '#151C3D',
                    borderColor:     isFirst ? '#FFD700' : '#1E2D5A',
                    boxShadow:       isFirst ? '0 0 16px rgba(255,215,0,0.12)' : 'none',
                    animationDelay:  `${i * 60}ms`,
                  }}
                >
                  {/* Medal / rank */}
                  <span className="text-2xl w-8 text-center flex-shrink-0">
                    {MEDALS[i] ?? <span className="text-gray-500 font-bold text-sm">{i + 1}</span>}
                  </span>

                  {/* Body */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xl font-extrabold text-brand-gold">{entry.score} pts</span>
                      <span
                        className="px-2 py-0.5 rounded-md border text-[11px] font-bold flex-shrink-0"
                        style={{ borderColor: catColor, color: catColor }}
                      >
                        {entry.category}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-0.5">
                      <span className="text-xs text-gray-400">
                        {entry.correct}/{entry.total} correct &nbsp;·&nbsp; {entry.accuracy}%
                      </span>
                      <span className="text-xs text-gray-600">{entry.date}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </main>
  );
}
