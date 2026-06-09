'use client';

import { createContext, useContext, useReducer } from 'react';
import allQuestions from '../data/questions.json';

const QuizContext = createContext(null);

export const QUESTIONS_PER_GAME   = 10;
export const POINTS_CORRECT       = 10;
export const POINTS_SPEED_BONUS   = 5;
export const SPEED_BONUS_THRESHOLD = 5; // seconds remaining

const initialState = {
  category:     'All',
  questions:    [],
  currentIndex: 0,
  score:        0,
  correctCount: 0,
  answers:      [],
  phase:        'idle', // idle | playing | finished
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickQuestions(category) {
  const pool = category === 'All'
    ? allQuestions
    : allQuestions.filter(q => q.category === category);
  return shuffle(pool).slice(0, Math.min(QUESTIONS_PER_GAME, pool.length));
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_CATEGORY':
      return { ...state, category: action.payload };

    case 'START_GAME':
      return { ...initialState, category: state.category, questions: pickQuestions(state.category), phase: 'playing' };

    case 'ANSWER_QUESTION': {
      const { selectedOption, timeRemaining } = action.payload;
      const current   = state.questions[state.currentIndex];
      const isCorrect = selectedOption === current.answer;
      const bonus     = isCorrect && timeRemaining >= SPEED_BONUS_THRESHOLD ? POINTS_SPEED_BONUS : 0;
      const points    = isCorrect ? POINTS_CORRECT + bonus : 0;
      return {
        ...state,
        score:        state.score + points,
        correctCount: state.correctCount + (isCorrect ? 1 : 0),
        answers: [...state.answers, {
          questionId: current.id,
          selected:   selectedOption,
          correct:    current.answer,
          isCorrect,
          points,
        }],
      };
    }

    case 'NEXT_QUESTION': {
      const next = state.currentIndex + 1;
      return next >= state.questions.length
        ? { ...state, phase: 'finished' }
        : { ...state, currentIndex: next };
    }

    case 'RESET':
      return { ...initialState, category: state.category };

    default:
      return state;
  }
}

export function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <QuizContext.Provider value={{ state, dispatch }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error('useQuiz must be inside QuizProvider');
  return ctx;
}
