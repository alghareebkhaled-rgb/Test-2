import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';

const TIMER_DURATION = 15;

export default function TimerBar({ timeLeft, totalTime = TIMER_DURATION }) {
  const widthAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const ratio = timeLeft / totalTime;
    Animated.timing(widthAnim, {
      toValue: ratio,
      duration: 900,
      useNativeDriver: false,
    }).start();
  }, [timeLeft]);

  const barColor = widthAnim.interpolate({
    inputRange: [0, 0.33, 0.66, 1],
    outputRange: ['#EF4444', '#F97316', '#FBBF24', '#34D399'],
  });

  const textColor = timeLeft <= 5 ? '#EF4444' : timeLeft <= 9 ? '#FBBF24' : '#34D399';

  return (
    <View style={styles.container}>
      <View style={styles.trackWrapper}>
        <View style={styles.track}>
          <Animated.View
            style={[
              styles.fill,
              {
                flex: widthAnim,
                backgroundColor: barColor,
              },
            ]}
          />
          <View style={{ flex: Animated.subtract(1, widthAnim) }} />
        </View>
      </View>
      <Text style={[styles.label, { color: textColor }]}>{timeLeft}s</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  trackWrapper: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1E2D5A',
    overflow: 'hidden',
  },
  track: {
    flex: 1,
    flexDirection: 'row',
  },
  fill: {
    borderRadius: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    width: 30,
    textAlign: 'right',
  },
});
