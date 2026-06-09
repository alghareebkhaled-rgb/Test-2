'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useQuiz, QUESTIONS_PER_GAME, POINTS_CORRECT, POINTS_SPEED_BONUS } from '../../src/context/QuizContext';
import { saveScore } from '../../src/utils/storage';

function getStars(accuracy) {
  if (accuracy >= 90) return 3;
  if (accuracy >= 60) return 2;
  if (accuracy >= 30) return 1;
  return 0;
}

function getRank(accuracy) {
  if (accuracy === 100) return { label: 'Perfect!',   color: '#FFD700', emoji: '👑' };
  if (accuracy >= 80)   return { label: 'Expert',     color: '#34D399', emoji: '🏆' };
  if (accuracy >= 60)   return { label: 'Good Job',   color: '#4F8EF7', emoji: '🎯' };
  if (accuracy >= 40)   return { label: 'Keep Going', color: '#F59E0B', emoji: '💪' };
  return                       { label: 'Try Again',  color: '#EF4444', emoji: '📚' };
}

export default function ResultPage() {
  const router              = useRouter();
  const { state, dispatch } = useQuiz();
  const saved               = useRef(false);

  const total    = state.questions.length;
  const accuracy = total > 0 ? Math.round((state.correctCount / total) * 100) : 0;
  const stars    = getStars(accuracy);
  const rank     = getRank(accuracy);
  const maxScore = QUESTIONS_PER_GAME * (POINTS_CORRECT + POINTS_SPEED_BONUS);

  useEffect(() => {
    if (state.phase === 'idle') { router.replace('/'); return; }
    if (!saved.current) {
      saved.current = true;
      saveScore({
        score:    state.score,
        correct:  state.correctCount,
        total,
        accuracy,
        category: state.category,
        date:     new Date().toLocaleDateString(),
      });
    }
  }, []);

  function handlePlayAgain() {
    dispatch({ type: 'START_GAME' });
    router.replace('/quiz');
  }

  function handleHome() {
    dispatch({ type: 'RESET' });
    router.replace('/');
  }

  return (
    <main className="min-h-screen flex flex-col items-center py-8 px-4">
      <div className="w-full max-w-md flex flex-col gap-6">

        {/* Rank */}
        <div className="text-center animate-pop-in">
          <div className="text-6xl mb-2">{rank.emoji}</div>
          <h2 className="text-3xl font-extrabold" style={{ color: rank.color }}>{rank.label}</h2>
          <div className="flex justify-center gap-2 mt-3">
            {[0, 1, 2].map(i => (
              <span key={i} className="text-3xl" style={{ color: i < stars ? '#FFD700' : '#2D3F6E' }}>★</span>
            ))}
          </div>
        </div>

        {/* Score circle */}
        <div className="flex justify-center animate-pop-in">
          <div
            className="w-40 h-40 rounded-full border-4 border-brand-blue flex flex-col items-center justify-center"
            style={{ background: 'linear-gradient(135deg,#1D3461,#1E2D5A)', boxShadow: '0 0 30px rgba(79,142,247,0.35)' }}
          >
            <span className="text-5xl font-extrabold text-brand-gold leading-none">{state.score}</span>
            <span className="text-xs text-gray-400 font-medium mt-1">/ {maxScore} pts</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 animate-fade-up">
          {[
            { value: `${accuracy}%`, label: 'Accuracy',  color: '#FFFFFF' },
            { value: state.correctCount,               label: 'Correct',   color: '#34D399' },
            { value: total - state.correctCount,       label: 'Wrong',     color: '#EF4444' },
          ].map(s => (
            <div key={s.label} className="bg-navy-800 border border-navy-700 rounded-2xl p-4 text-center flex flex-col gap-1">
              <span className="text-2xl font-extrabold" style={{ color: s.color }}>{s.value}</span>
              <span className="text-[11px] text-gray-400 font-semibold tracking-wide uppercase">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Answer review */}
        <div className="flex flex-col gap-2 animate-fade-up">
          <p className="text-[11px] font-bold tracking-[2px] text-gray-500 uppercase">Answer Review</p>
          {state.answers.map((ans, i) => {
            const q = state.questions[i];
            return (
              <div
                key={i}
                className="flex items-center gap-3 rounded-xl border p-3"
                style={{
                  backgroundColor: ans.isCorrect ? '#0D2B1A' : '#1F0D0D',
                  borderColor:     ans.isCorrect ? '#14532D' : '#3B1515',
                }}
              >
                <span className="text-gray-500 text-sm font-bold w-5 text-center">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-300 text-xs font-medium truncate">{q?.question}</p>
                  <p className="text-xs font-semibold mt-0.5" style={{ color: ans.isCorrect ? '#34D399' : '#EF4444' }}>
                    {ans.isCorrect
                      ? `✓ ${ans.selected}`
                      : ans.selected
                        ? `✗ ${ans.selected}`
                        : '⏰ No answer'}
                  </p>
                </div>
                <span className="text-brand-gold text-sm font-bold">+{ans.points}</span>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 pb-4">
          <button
            onClick={handlePlayAgain}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold text-base hover:from-blue-400 hover:to-blue-600 transition-all duration-200 active:scale-[0.98]"
            style={{ boxShadow: '0 4px 20px rgba(59,130,246,0.4)' }}
          >
            ▶ &nbsp; Play Again
          </button>
          <button
            onClick={handleHome}
            className="w-full py-3.5 rounded-2xl border-2 border-navy-600 bg-navy-700 text-white font-semibold hover:border-brand-blue transition-all duration-200"
          >
            🏠 &nbsp; Home
          </button>
          <button
            onClick={() => router.push('/leaderboard')}
            className="w-full py-3.5 rounded-2xl border-2 border-navy-600 bg-navy-700 text-white font-semibold hover:border-brand-blue transition-all duration-200"
          >
            🏆 &nbsp; Leaderboard
          </button>
        </div>

      </div>
    </main>
  );
}
