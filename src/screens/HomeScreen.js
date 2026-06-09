import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useQuiz } from '../context/QuizContext';

const CATEGORIES = [
  { id: 'All', label: '🌍 All', color: '#4F8EF7' },
  { id: 'GCC', label: '🏜️ GCC', color: '#F59E0B' },
  { id: 'Arab World', label: '🕌 Arab World', color: '#A78BFA' },
  { id: 'Global', label: '✈️ Global', color: '#34D399' },
];

export default function HomeScreen({ navigation }) {
  const { state, dispatch } = useQuiz();

  function handleStart() {
    dispatch({ type: 'START_GAME' });
    navigation.navigate('Quiz');
  }

  return (
    <LinearGradient colors={['#0A0E27', '#0F1C3F', '#0A0E27']} style={styles.flex}>
      <SafeAreaView style={styles.flex}>
        <StatusBar barStyle="light-content" />

        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.globe}>🌐</Text>
            <Text style={styles.title}>Country Quiz</Text>
            <Text style={styles.subtitle}>Test your world knowledge</Text>
          </View>

          {/* Stats badge */}
          <View style={styles.statsBadge}>
            <Text style={styles.statsText}>35 Questions  •  4 Categories  •  15s Timer</Text>
          </View>

          {/* Category selector */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>SELECT CATEGORY</Text>
            <View style={styles.categoryGrid}>
              {CATEGORIES.map((cat) => {
                const selected = state.category === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    onPress={() => dispatch({ type: 'SET_CATEGORY', payload: cat.id })}
                    activeOpacity={0.8}
                    style={[
                      styles.categoryChip,
                      selected && { borderColor: cat.color, backgroundColor: cat.color + '22' },
                    ]}
                  >
                    <Text style={[styles.categoryText, selected && { color: cat.color }]}>
                      {cat.label}
                    </Text>
                    {selected && (
                      <View style={[styles.activeDot, { backgroundColor: cat.color }]} />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Action buttons */}
          <View style={styles.actions}>
            <TouchableOpacity onPress={handleStart} activeOpacity={0.85}>
              <LinearGradient
                colors={['#3B82F6', '#1D4ED8']}
                style={styles.startButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.startIcon}>▶</Text>
                <Text style={styles.startText}>Start Game</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate('Leaderboard')}
              activeOpacity={0.8}
              style={styles.secondaryButton}
            >
              <Text style={styles.secondaryText}>🏆  Leaderboard</Text>
            </TouchableOpacity>
          </View>

          {/* How to play */}
          <View style={styles.howToPlay}>
            <Text style={styles.howTitle}>How to Play</Text>
            <View style={styles.howRow}>
              <Text style={styles.howIcon}>🎯</Text>
              <Text style={styles.howText}>10 random questions per game</Text>
            </View>
            <View style={styles.howRow}>
              <Text style={styles.howIcon}>⏱</Text>
              <Text style={styles.howText}>15 seconds per question</Text>
            </View>
            <View style={styles.howRow}>
              <Text style={styles.howIcon}>⚡</Text>
              <Text style={styles.howText}>+10 pts correct  •  +5 speed bonus</Text>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    paddingTop: 10,
  },
  globe: {
    fontSize: 56,
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 14,
    color: '#8892B0',
    marginTop: 4,
    letterSpacing: 0.5,
  },
  statsBadge: {
    backgroundColor: '#1E2D5A',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#2D3F6E',
  },
  statsText: {
    color: '#8892B0',
    fontSize: 12,
    fontWeight: '500',
  },
  section: {
    gap: 12,
  },
  sectionLabel: {
    color: '#8892B0',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#2D3F6E',
    backgroundColor: '#1E2D5A',
    gap: 6,
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  actions: {
    gap: 12,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 16,
    gap: 10,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  startIcon: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  startText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  secondaryButton: {
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#2D3F6E',
    alignItems: 'center',
    backgroundColor: '#1E2D5A',
  },
  secondaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  howToPlay: {
    backgroundColor: '#12192E',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1E2D5A',
    gap: 8,
  },
  howTitle: {
    color: '#8892B0',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  howRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  howIcon: {
    fontSize: 16,
    width: 24,
    textAlign: 'center',
  },
  howText: {
    color: '#CBD5E1',
    fontSize: 13,
    fontWeight: '500',
  },
});
