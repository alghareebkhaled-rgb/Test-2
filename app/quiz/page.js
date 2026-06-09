'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useQuiz } from '../../src/context/QuizContext';
import TimerBar    from '../../src/components/TimerBar';
import ProgressBar from '../../src/components/ProgressBar';
import OptionButton from '../../src/components/OptionButton';

const TIMER_DURATION   = 15;
const AUTO_ADVANCE_MS  = 1500;

const CAT_COLORS = {
  GCC:          '#F59E0B',
  'Arab World': '#A78BFA',
  Global:       '#34D399',
  All:          '#4F8EF7',
};

export default function QuizPage() {
  const router              = useRouter();
  const { state, dispatch } = useQuiz();
  const [timeLeft, setTimeLeft]         = useState(TIMER_DURATION);
  const [selectedOption, setSelected]   = useState(null);
  const [answered, setAnswered]         = useState(false);
  const [flash, setFlash]               = useState(null); // 'correct' | 'wrong' | null
  const timerRef = useRef(null);

  const question = state.questions[state.currentIndex];

  const stopTimer = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  }, []);

  const commitAnswer = useCallback((option, remaining) => {
    stopTimer();
    const isCorrect = option === question?.answer;
    setSelected(option);
    setAnswered(true);
    setFlash(isCorrect ? 'correct' : 'wrong');
    dispatch({ type: 'ANSWER_QUESTION', payload: { selectedOption: option, timeRemaining: remaining } });
    setTimeout(() => dispatch({ type: 'NEXT_QUESTION' }), AUTO_ADVANCE_MS);
  }, [question, dispatch, stopTimer]);

  const handleTimeout = useCallback(() => {
    stopTimer();
    setAnswered(true);
    setFlash('wrong');
    dispatch({ type: 'ANSWER_QUESTION', payload: { selectedOption: null, timeRemaining: 0 } });
    setTimeout(() => dispatch({ type: 'NEXT_QUESTION' }), AUTO_ADVANCE_MS);
  }, [dispatch, stopTimer]);

  // Reset per question
  useEffect(() => {
    if (state.phase !== 'playing') return;
    setTimeLeft(TIMER_DURATION);
    setSelected(null);
    setAnswered(false);
    setFlash(null);

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { clearInterval(timerRef.current); return 0; }
        return prev - 1;
      });
    }, 1000);

    return stopTimer;
  }, [state.currentIndex, state.phase]);

  // Timeout at 0
  useEffect(() => {
    if (timeLeft === 0 && !answered) handleTimeout();
  }, [timeLeft, answered]);

  // Navigate when finished
  useEffect(() => {
    if (state.phase === 'finished') router.replace('/result');
  }, [state.phase]);

  // Guard: redirect if no active game
  useEffect(() => {
    if (state.phase === 'idle') router.replace('/');
  }, []);

  if (!question) return null;

  const getOptionState = (opt) => {
    if (!answered) return 'idle';
    if (opt === question.answer) return 'correct';
    if (opt === selectedOption)  return 'wrong';
    return 'idle';
  };

  const catColor  = CAT_COLORS[question.category] || '#4F8EF7';
  const flashBg   = flash === 'correct' ? 'rgba(52,211,153,0.07)' : flash === 'wrong' ? 'rgba(239,68,68,0.07)' : 'transparent';

  return (
    <main className="min-h-screen flex flex-col items-center py-4 px-0">
      <div className="w-full max-w-md flex flex-col h-full">

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3">
          <button
            onClick={() => { stopTimer(); router.replace('/'); }}
            className="w-9 h-9 rounded-xl bg-navy-700 flex items-center justify-center text-gray-400 hover:text-white hover:bg-navy-600 transition-colors text-sm font-bold"
          >
            ✕
          </button>
          <div
            className="px-3 py-1 rounded-full border text-xs font-bold tracking-wide"
            style={{ borderColor: catColor, color: catColor }}
          >
            {question.category}
          </div>
          <div className="bg-navy-700 rounded-xl px-3 py-1 text-center">
            <div className="text-[9px] font-bold tracking-widest text-gray-500 uppercase">Score</div>
            <div className="text-lg font-extrabold text-brand-gold leading-tight">{state.score}</div>
          </div>
        </div>

        {/* Progress */}
        <ProgressBar current={state.currentIndex} total={state.questions.length} />

        {/* Timer */}
        <TimerBar timeLeft={timeLeft} totalTime={TIMER_DURATION} />

        {/* Question card */}
        <div
          className="mx-5 mb-5 rounded-2xl border border-navy-700 overflow-hidden transition-colors duration-300"
          style={{ backgroundColor: flashBg || '#151C3D' }}
        >
          <div className="p-5 bg-navy-800 flex flex-col gap-2">
            <span className="text-[10px] font-bold tracking-[2px] text-gray-500 uppercase">
              {question.subcategory}
            </span>
            <p className="text-[17px] font-semibold text-white leading-relaxed">
              {question.question}
            </p>
          </div>
        </div>

        {/* Options */}
        <div className="px-5 flex flex-col gap-2.5">
          {question.options.map((opt, i) => (
            <OptionButton
              key={opt}
              option={opt}
              index={i}
              onPress={(o) => commitAnswer(o, timeLeft)}
              state={getOptionState(opt)}
              disabled={answered}
            />
          ))}
        </div>

        {/* Timeout banner */}
        {answered && selectedOption === null && (
          <div className="mx-5 mt-4 bg-[#2D1B1B] border border-brand-red rounded-xl p-3 text-center animate-fade-up">
            <p className="text-red-300 text-sm font-semibold">
              ⏰ Time&apos;s up! &nbsp; Correct: <span className="text-brand-teal">{question.answer}</span>
            </p>
          </div>
        )}

      </div>
    </main>
  );
}
