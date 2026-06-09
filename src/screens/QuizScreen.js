import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useQuiz } from '../context/QuizContext';
import TimerBar from '../components/TimerBar';
import ProgressBar from '../components/ProgressBar';
import OptionButton from '../components/OptionButton';

const TIMER_DURATION = 15;
const AUTO_ADVANCE_DELAY = 1500;

const CATEGORY_COLORS = {
  GCC: '#F59E0B',
  'Arab World': '#A78BFA',
  Global: '#34D399',
  All: '#4F8EF7',
};

export default function QuizScreen({ navigation }) {
  const { state, dispatch, QUESTIONS_PER_GAME } = useQuiz();
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATION);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answered, setAnswered] = useState(false);
  const timerRef = useRef(null);
  const feedbackAnim = useRef(new Animated.Value(0)).current;

  const question = state.questions[state.currentIndex];

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const flashFeedback = useCallback((isCorrect) => {
    feedbackAnim.setValue(isCorrect ? 1 : -1);
    Animated.timing(feedbackAnim, {
      toValue: 0,
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [feedbackAnim]);

  const handleAnswer = useCallback((option) => {
    if (answered) return;
    stopTimer();
    const isCorrect = option === question.answer;
    setSelectedOption(option);
    setAnswered(true);
    flashFeedback(isCorrect);

    dispatch({
      type: 'ANSWER_QUESTION',
      payload: { selectedOption: option, timeRemaining: timeLeft },
    });

    setTimeout(() => {
      dispatch({ type: 'NEXT_QUESTION' });
    }, AUTO_ADVANCE_DELAY);
  }, [answered, question, timeLeft, dispatch, stopTimer, flashFeedback]);

  const handleTimeout = useCallback(() => {
    if (answered) return;
    setAnswered(true);
    setSelectedOption(null);
    flashFeedback(false);

    dispatch({
      type: 'ANSWER_QUESTION',
      payload: { selectedOption: null, timeRemaining: 0 },
    });

    setTimeout(() => {
      dispatch({ type: 'NEXT_QUESTION' });
    }, AUTO_ADVANCE_DELAY);
  }, [answered, dispatch, flashFeedback]);

  // Start / reset timer when question changes
  useEffect(() => {
    if (state.phase !== 'playing') return;
    setTimeLeft(TIMER_DURATION);
    setSelectedOption(null);
    setAnswered(false);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return stopTimer;
  }, [state.currentIndex, state.phase]);

  // Trigger timeout when timer hits 0
  useEffect(() => {
    if (timeLeft === 0 && !answered) handleTimeout();
  }, [timeLeft]);

  // Navigate when game finishes
  useEffect(() => {
    if (state.phase === 'finished') {
      navigation.replace('Result');
    }
  }, [state.phase]);

  if (!question) return null;

  const getOptionState = (opt) => {
    if (!answered) return 'idle';
    if (opt === question.answer) return 'correct';
    if (opt === selectedOption) return 'wrong';
    return 'idle';
  };

  const feedbackBg = feedbackAnim.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ['rgba(239,68,68,0.08)', 'rgba(0,0,0,0)', 'rgba(52,211,153,0.08)'],
  });

  const catColor = CATEGORY_COLORS[question.category] || '#4F8EF7';

  return (
    <LinearGradient colors={['#0A0E27', '#0F1C3F', '#0A0E27']} style={styles.flex}>
      <SafeAreaView style={styles.flex}>
        <StatusBar barStyle="light-content" />

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => { stopTimer(); navigation.replace('Home'); }}
            style={styles.backBtn}
          >
            <Text style={styles.backText}>✕</Text>
          </TouchableOpacity>
          <View style={[styles.catBadge, { borderColor: catColor }]}>
            <Text style={[styles.catText, { color: catColor }]}>{question.category}</Text>
          </View>
          <View style={styles.scorePill}>
            <Text style={styles.scoreLabel}>SCORE</Text>
            <Text style={styles.scoreValue}>{state.score}</Text>
          </View>
        </View>

        {/* Progress */}
        <ProgressBar current={state.currentIndex} total={state.questions.length} />

        {/* Timer */}
        <TimerBar timeLeft={timeLeft} totalTime={TIMER_DURATION} />

        {/* Question card */}
        <Animated.View style={[styles.questionCard, { backgroundColor: feedbackBg }]}>
          <View style={styles.questionInner}>
            <Text style={styles.subcategory}>{question.subcategory?.toUpperCase()}</Text>
            <Text style={styles.questionText}>{question.question}</Text>
          </View>
        </Animated.View>

        {/* Options */}
        <View style={styles.options}>
          {question.options.map((opt, i) => (
            <OptionButton
              key={opt}
              option={opt}
              index={i}
              onPress={handleAnswer}
              state={answered ? getOptionState(opt) : 'idle'}
              disabled={answered}
            />
          ))}
        </View>

        {/* Timeout message */}
        {answered && !selectedOption && (
          <View style={styles.timeoutBanner}>
            <Text style={styles.timeoutText}>⏰ Time's up!  Correct: {question.answer}</Text>
          </View>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#1E2D5A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backText: {
    color: '#8892B0',
    fontSize: 14,
    fontWeight: '700',
  },
  catBadge: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
  },
  catText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  scorePill: {
    alignItems: 'center',
    backgroundColor: '#1E2D5A',
    borderRadius: 10,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  scoreLabel: {
    color: '#8892B0',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  scoreValue: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: '800',
  },
  questionCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1E2D5A',
    overflow: 'hidden',
  },
  questionInner: {
    padding: 22,
    backgroundColor: '#151C3D',
    gap: 10,
  },
  subcategory: {
    fontSize: 10,
    color: '#8892B0',
    fontWeight: '700',
    letterSpacing: 2,
  },
  questionText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
    lineHeight: 26,
  },
  options: {
    paddingHorizontal: 20,
  },
  timeoutBanner: {
    marginHorizontal: 20,
    marginTop: 10,
    backgroundColor: '#2D1B1B',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#EF4444',
    alignItems: 'center',
  },
  timeoutText: {
    color: '#FCA5A5',
    fontSize: 13,
    fontWeight: '600',
  },
});
