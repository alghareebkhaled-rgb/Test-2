import React, { useEffect, useRef } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function OptionButton({ option, index, onPress, state, disabled }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const bgAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (state === 'correct') {
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 1.04, duration: 150, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
      ]).start();
      Animated.timing(bgAnim, { toValue: 1, duration: 250, useNativeDriver: false }).start();
    } else if (state === 'wrong') {
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 0.97, duration: 100, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
      ]).start();
      Animated.timing(bgAnim, { toValue: 2, duration: 250, useNativeDriver: false }).start();
    } else {
      bgAnim.setValue(0);
    }
  }, [state]);

  const backgroundColor = bgAnim.interpolate({
    inputRange: [0, 1, 2],
    outputRange: ['#1E2D5A', '#16532D', '#5B1A1A'],
  });

  const borderColor = bgAnim.interpolate({
    inputRange: [0, 1, 2],
    outputRange: ['#2D3F6E', '#34D399', '#EF4444'],
  });

  const textColor =
    state === 'correct' ? '#34D399' : state === 'wrong' ? '#EF4444' : '#FFFFFF';

  const letterBg =
    state === 'correct' ? '#34D399' : state === 'wrong' ? '#EF4444' : '#2D3F6E';

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale: scaleAnim }] }]}>
      <Animated.View style={[styles.outer, { backgroundColor, borderColor }]}>
        <TouchableOpacity
          onPress={() => !disabled && onPress(option)}
          activeOpacity={0.75}
          disabled={disabled}
          style={styles.inner}
        >
          <View style={[styles.letter, { backgroundColor: letterBg }]}>
            <Text style={styles.letterText}>{OPTION_LETTERS[index]}</Text>
          </View>
          <Text style={[styles.optionText, { color: textColor }]}>{option}</Text>
          {state === 'correct' && <Text style={styles.icon}>✓</Text>}
          {state === 'wrong' && <Text style={styles.icon}>✗</Text>}
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 10,
  },
  outer: {
    borderRadius: 14,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  letter: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  letterText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    lineHeight: 20,
  },
  icon: {
    fontSize: 18,
    fontWeight: '700',
  },
});
