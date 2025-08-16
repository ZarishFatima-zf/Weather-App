import React from 'react';
import { Animated, Dimensions } from 'react-native';

const { height, width } = Dimensions.get("window");

export default function AnimatedBackground({ color1, color2 }) {
  const animation = new Animated.Value(0);

  Animated.loop(
    Animated.sequence([
      Animated.timing(animation, { toValue: 1, duration: 4000, useNativeDriver: false }),
      Animated.timing(animation, { toValue: 0, duration: 4000, useNativeDriver: false })
    ])
  ).start();

  const bgColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [color1, color2]
  });

  return (
    <Animated.View style={{
      position: 'absolute',
      height,
      width,
      backgroundColor: bgColor
    }} />
  );
}
