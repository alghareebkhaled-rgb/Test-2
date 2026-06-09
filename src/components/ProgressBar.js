import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProgressBar({ current, total }) {
  const dots = Array.from({ length: total }, (_, i) => i);

  return (
    <View style={styles.container}>
      <View style={styles.dots}>
        {dots.map((i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i < current && styles.dotDone,
              i === current && styles.dotActive,
            ]}
          />
        ))}
      </View>
      <Text style={styles.label}>
        {current + 1} / {total}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  dots: {
    flex: 1,
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#1E2D5A',
  },
  dotDone: {
    backgroundColor: '#34D399',
  },
  dotActive: {
    backgroundColor: '#4F8EF7',
  },
  label: {
    fontSize: 13,
    color: '#8892B0',
    fontWeight: '600',
  },
});
