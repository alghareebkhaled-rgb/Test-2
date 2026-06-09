import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { getLeaderboard, clearLeaderboard } from '../utils/storage';

const RANK_MEDALS = { 0: '🥇', 1: '🥈', 2: '🥉' };
const CATEGORY_COLORS = {
  GCC: '#F59E0B',
  'Arab World': '#A78BFA',
  Global: '#34D399',
  All: '#4F8EF7',
};

function EmptyState() {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyIcon}>🏆</Text>
      <Text style={styles.emptyTitle}>No scores yet</Text>
      <Text style={styles.emptySubtitle}>Play a game to see your scores here</Text>
    </View>
  );
}

export default function LeaderboardScreen({ navigation }) {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLeaderboard().then((data) => {
      setEntries(data);
      setLoading(false);
    });
  }, []);

  function handleClear() {
    Alert.alert(
      'Clear Leaderboard',
      'Are you sure you want to delete all scores?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearLeaderboard();
            setEntries([]);
          },
        },
      ]
    );
  }

  function renderItem({ item, index }) {
    const catColor = CATEGORY_COLORS[item.category] || '#4F8EF7';
    return (
      <View style={[styles.row, index === 0 && styles.rowFirst]}>
        <Text style={styles.medal}>{RANK_MEDALS[index] ?? `${index + 1}`}</Text>
        <View style={styles.rowBody}>
          <View style={styles.rowTop}>
            <Text style={styles.rowScore}>{item.score} pts</Text>
            <View style={[styles.catTag, { borderColor: catColor }]}>
              <Text style={[styles.catTagText, { color: catColor }]}>{item.category}</Text>
            </View>
          </View>
          <View style={styles.rowBottom}>
            <Text style={styles.rowMeta}>
              {item.correct}/{item.total} correct · {item.accuracy}% accuracy
            </Text>
            <Text style={styles.rowDate}>{item.date}</Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <LinearGradient colors={['#0A0E27', '#0F1C3F', '#0A0E27']} style={styles.flex}>
      <SafeAreaView style={styles.flex}>
        <StatusBar barStyle="light-content" />

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Leaderboard</Text>
          {entries.length > 0 ? (
            <TouchableOpacity onPress={handleClear} style={styles.clearBtn}>
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>
          ) : (
            <View style={{ width: 50 }} />
          )}
        </View>

        <FlatList
          data={entries}
          keyExtractor={(_, i) => String(i)}
          renderItem={renderItem}
          ListEmptyComponent={!loading ? <EmptyState /> : null}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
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
    paddingVertical: 16,
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#1E2D5A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  clearBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#EF4444',
  },
  clearText: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#151C3D',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1E2D5A',
    gap: 14,
  },
  rowFirst: {
    borderColor: '#FFD700',
    backgroundColor: '#1A1A0D',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  medal: {
    fontSize: 24,
    width: 36,
    textAlign: 'center',
  },
  rowBody: {
    flex: 1,
    gap: 4,
  },
  rowTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowScore: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFD700',
  },
  catTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  catTagText: {
    fontSize: 11,
    fontWeight: '700',
  },
  rowBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowMeta: {
    color: '#8892B0',
    fontSize: 12,
    fontWeight: '500',
  },
  rowDate: {
    color: '#4A5568',
    fontSize: 11,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    gap: 12,
  },
  emptyIcon: {
    fontSize: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#8892B0',
    textAlign: 'center',
  },
});
