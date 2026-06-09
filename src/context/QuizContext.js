import React, { createContext, useContext, useReducer } from 'react';
import allQuestions from '../data/questions.json';

const QuizContext = createContext(null);

const QUESTIONS_PER_GAME = 10;
const POINTS_CORRECT = 10;
const POINTS_SPEED_BONUS = 5;
const SPEED_BONUS_THRESHOLD = 5; // seconds remaining to earn bonus

const initialState = {
  category: 'All',
  questions: [],
  currentIndex: 0,
  score: 0,
  correctCount: 0,
  answers: [],
  phase: 'idle', // idle | playing | finished
};

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getQuestions(category) {
  const pool =
    category === 'All'
      ? allQuestions
      : allQuestions.filter((q) => q.category === category);
  const shuffled = shuffleArray(pool);
  return shuffled.slice(0, Math.min(QUESTIONS_PER_GAME, shuffled.length));
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_CATEGORY':
      return { ...state, category: action.payload };

    case 'START_GAME': {
      const questions = getQuestions(state.category);
      return {
        ...initialState,
        category: state.category,
        questions,
        phase: 'playing',
      };
    }

    case 'ANSWER_QUESTION': {
      const { selectedOption, timeRemaining } = action.payload;
      const current = state.questions[state.currentIndex];
      const isCorrect = selectedOption === current.answer;
      const speedBonus =
        isCorrect && timeRemaining >= SPEED_BONUS_THRESHOLD
          ? POINTS_SPEED_BONUS
          : 0;
      const points = isCorrect ? POINTS_CORRECT + speedBonus : 0;

      return {
        ...state,
        score: state.score + points,
        correctCount: state.correctCount + (isCorrect ? 1 : 0),
        answers: [
          ...state.answers,
          {
            questionId: current.id,
            selected: selectedOption,
            correct: current.answer,
            isCorrect,
            points,
          },
        ],
      };
    }

    case 'NEXT_QUESTION': {
      const nextIndex = state.currentIndex + 1;
      if (nextIndex >= state.questions.length) {
        return { ...state, phase: 'finished' };
      }
      return { ...state, currentIndex: nextIndex };
    }

    case 'FINISH_GAME':
      return { ...state, phase: 'finished' };

    case 'RESET':
      return { ...initialState, category: state.category };

    default:
      return state;
  }
}

export function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <QuizContext.Provider value={{ state, dispatch, POINTS_CORRECT, POINTS_SPEED_BONUS, QUESTIONS_PER_GAME }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error('useQuiz must be used inside QuizProvider');
  return ctx;
}
