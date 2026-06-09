'use client';

const KEY     = 'country_quiz_leaderboard';
const MAX     = 10;

export function saveScore(entry) {
  try {
    const existing = getLeaderboard();
    const updated  = [...existing, entry]
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX);
    localStorage.setItem(KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export function getLeaderboard() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function clearLeaderboard() {
  localStorage.removeItem(KEY);
}
