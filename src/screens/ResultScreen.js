import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Animated,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useQuiz } from '../context/QuizContext';
import { saveScore } from '../utils/storage';

function getStars(accuracy) {
  if (accuracy >= 90) return 3;
  if (accuracy >= 60) return 2;
  if (accuracy >= 30) return 1;
  return 0;
}

function getRank(accuracy) {
  if (accuracy === 100) return { label: 'Perfect!', color: '#FFD700', emoji: '👑' };
  if (accuracy >= 80) return { label: 'Expert', color: '#34D399', emoji: '🏆' };
  if (accuracy >= 60) return { label: 'Good Job', color: '#4F8EF7', emoji: '🎯' };
  if (accuracy >= 40) return { label: 'Keep Going', color: '#F59E0B', emoji: '💪' };
  return { label: 'Try Again', color: '#EF4444', emoji: '📚' };
}

export default function ResultScreen({ navigation }) {
  const { state, dispatch, QUESTIONS_PER_GAME, POINTS_CORRECT, POINTS_SPEED_BONUS } = useQuiz();
  const scoreSaved = useRef(false);

  const total = state.questions.length;
  const accuracy = total > 0 ? Math.round((state.correctCount / total) * 100) : 0;
  const stars = getStars(accuracy);
  const rank = getRank(accuracy);
  const maxScore = QUESTIONS_PER_GAME * (POINTS_CORRECT + POINTS_SPEED_BONUS);

  const scoreAnim = useRef(new Animated.Value(0)).current;
  const cardAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scoreAnim, { toValue: 1, tension: 60, friction: 7, useNativeDriver: true }),
      Animated.timing(cardAnim, { toValue: 1, duration: 600, delay: 300, useNativeDriver: true }),
    ]).start();

    if (!scoreSaved.current) {
      scoreSaved.current = true;
      saveScore({
        score: state.score,
        correct: state.correctCount,
        total,
        accuracy,
        category: state.category,
        date: new Date().toLocaleDateString(),
      });
    }
  }, []);

  function handlePlayAgain() {
    dispatch({ type: 'START_GAME' });
    navigation.replace('Quiz');
  }

  function handleHome() {
    dispatch({ type: 'RESET' });
    navigation.replace('Home');
  }

  const scoreScale = scoreAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.5, 1],
  });

  const cardOpacity = cardAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const cardTranslate = cardAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [30, 0],
  });

  return (
    <LinearGradient colors={['#0A0E27', '#0F1C3F', '#0A0E27']} style={styles.flex}>
      <SafeAreaView style={styles.flex}>
        <StatusBar barStyle="light-content" />
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          {/* Trophy / rank area */}
          <View style={styles.topSection}>
            <Text style={styles.rankEmoji}>{rank.emoji}</Text>
            <Text style={[styles.rankLabel, { color: rank.color }]}>{rank.label}</Text>
            <View style={styles.stars}>
              {[0, 1, 2].map((i) => (
                <Text key={i} style={[styles.star, i < stars ? styles.starOn : styles.starOff]}>
                  ★
                </Text>
              ))}
            </View>
          </View>

          {/* Score circle */}
          <Animated.View
            style={[styles.scoreCircle, { transform: [{ scale: scoreScale }] }]}
          >
            <LinearGradient
              colors={['#1D3461', '#1E2D5A']}
              style={styles.scoreCircleInner}
            >
              <Text style={styles.scoreNumber}>{state.score}</Text>
              <Text style={styles.scoreMaxLabel}>/ {maxScore} pts</Text>
            </LinearGradient>
          </Animated.View>

          {/* Stats cards */}
          <Animated.View
            style={[
              styles.statsGrid,
              { opacity: cardOpacity, transform: [{ translateY: cardTranslate }] },
            ]}
          >
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{accuracy}%</Text>
              <Text style={styles.statLabel}>Accuracy</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, { color: '#34D399' }]}>{state.correctCount}</Text>
              <Text style={styles.statLabel}>Correct</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, { color: '#EF4444' }]}>
                {total - state.correctCount}
              </Text>
              <Text style={styles.statLabel}>Wrong</Text>
            </View>
          </Animated.View>

          {/* Answer review */}
          <Animated.View style={[styles.reviewSection, { opacity: cardOpacity }]}>
            <Text style={styles.reviewTitle}>ANSWER REVIEW</Text>
            {state.answers.map((ans, i) => {
              const q = state.questions[i];
              return (
                <View key={i} style={[styles.reviewRow, ans.isCorrect ? styles.reviewCorrect : styles.reviewWrong]}>
                  <Text style={styles.reviewNum}>{i + 1}</Text>
                  <View style={styles.reviewContent}>
                    <Text style={styles.reviewQ} numberOfLines={1}>{q?.question}</Text>
                    <Text style={[styles.reviewA, { color: ans.isCorrect ? '#34D399' : '#EF4444' }]}>
                      {ans.isCorrect ? `✓ ${ans.selected}` : ans.selected ? `✗ ${ans.selected}` : '⏰ No answer'}
                    </Text>
                  </View>
                  <Text style={styles.reviewPts}>+{ans.points}</Text>
                </View>
              );
            })}
          </Animated.View>

          {/* Action buttons */}
          <View style={styles.actions}>
            <TouchableOpacity onPress={handlePlayAgain} activeOpacity={0.85}>
              <LinearGradient
                colors={['#3B82F6', '#1D4ED8']}
                style={styles.primaryBtn}
              >
                <Text style={styles.primaryBtnText}>▶  Play Again</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleHome} style={styles.secondaryBtn} activeOpacity={0.8}>
              <Text style={styles.secondaryBtnText}>🏠  Home</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigation.navigate('Leaderboard')}
              style={styles.secondaryBtn}
              activeOpacity={0.8}
            >
              <Text style={styles.secondaryBtnText}>🏆  Leaderboard</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
    gap: 24,
  },
  topSection: {
    alignItems: 'center',
    gap: 8,
  },
  rankEmoji: {
    fontSize: 56,
  },
  rankLabel: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  stars: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 4,
  },
  star: {
    fontSize: 28,
  },
  starOn: {
    color: '#FFD700',
  },
  starOff: {
    color: '#2D3F6E',
  },
  scoreCircle: {
    alignSelf: 'center',
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 3,
    borderColor: '#3B82F6',
    overflow: 'hidden',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  scoreCircleInner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreNumber: {
    fontSize: 48,
    fontWeight: '800',
    color: '#FFD700',
  },
  scoreMaxLabel: {
    fontSize: 13,
    color: '#8892B0',
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#151C3D',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1E2D5A',
    gap: 4,
  },
  statValue: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 11,
    color: '#8892B0',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  reviewSection: {
    gap: 8,
  },
  reviewTitle: {
    color: '#8892B0',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  reviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 12,
    gap: 10,
    borderWidth: 1,
  },
  reviewCorrect: {
    backgroundColor: '#0D2B1A',
    borderColor: '#14532D',
  },
  reviewWrong: {
    backgroundColor: '#1F0D0D',
    borderColor: '#3B1515',
  },
  reviewNum: {
    color: '#8892B0',
    fontSize: 13,
    fontWeight: '700',
    width: 20,
    textAlign: 'center',
  },
  reviewContent: {
    flex: 1,
    gap: 2,
  },
  reviewQ: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '500',
  },
  reviewA: {
    fontSize: 12,
    fontWeight: '600',
  },
  reviewPts: {
    color: '#FFD700',
    fontSize: 13,
    fontWeight: '700',
    minWidth: 30,
    textAlign: 'right',
  },
  actions: {
    gap: 12,
  },
  primaryBtn: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  secondaryBtn: {
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#2D3F6E',
    alignItems: 'center',
    backgroundColor: '#1E2D5A',
  },
  secondaryBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
