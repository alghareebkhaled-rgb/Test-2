import AsyncStorage from '@react-native-async-storage/async-storage';

const LEADERBOARD_KEY = '@country_quiz_leaderboard';
const MAX_ENTRIES = 10;

export async function saveScore(entry) {
  try {
    const existing = await getLeaderboard();
    const updated = [...existing, entry]
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_ENTRIES);
    await AsyncStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export async function getLeaderboard() {
  try {
    const raw = await AsyncStorage.getItem(LEADERBOARD_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function clearLeaderboard() {
  await AsyncStorage.removeItem(LEADERBOARD_KEY);
}
