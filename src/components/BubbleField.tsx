import React, { useEffect, useMemo, useRef } from "react";
import { Animated, Dimensions, StyleSheet, View } from "react-native";

type Bubble = { x: number; size: number; delay: number; duration: number; opacity: number };

export default function BubbleField({ count = 14 }: { count?: number }) {
  const { width, height } = Dimensions.get("window");
  const bubbles: Bubble[] = useMemo(() => {
    return new Array(count).fill(0).map((_, i) => {
      const size = 26 + Math.random() * 80;
      return {
        x: Math.random() * (width - size),
        size,
        delay: i * 250 + Math.random() * 500,
        duration: 7000 + Math.random() * 7000,
        opacity: 0.08 + Math.random() * 0.12,
      };
    });
  }, [count, width]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {bubbles.map((b, idx) => (
        <OneBubble key={idx} bubble={b} height={height} />
      ))}
    </View>
  );
}

function OneBubble({ bubble, height }: { bubble: Bubble; height: number }) {
  const y = useRef(new Animated.Value(height + bubble.size)).current;

  useEffect(() => {
    const loop = () => {
      y.setValue(height + bubble.size);
      Animated.sequence([
        Animated.delay(bubble.delay),
        Animated.timing(y, {
          toValue: -bubble.size - 60,
          duration: bubble.duration,
          useNativeDriver: true,
        }),
      ]).start(() => loop());
    };
    loop();
  }, [bubble, height, y]);

  return (
    <Animated.View
      style={[
        styles.bubble,
        {
          width: bubble.size,
          height: bubble.size,
          borderRadius: bubble.size / 2,
          left: bubble.x,
          opacity: bubble.opacity,
          transform: [{ translateY: y }],
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  bubble: {
    position: "absolute",
    bottom: -40,
    backgroundColor: "rgba(52,179,255,1)",
    borderWidth: 1,
    borderColor: "rgba(0,194,168,0.35)",
  },
});
