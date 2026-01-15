import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../theme/theme";

export default function GradientBackground({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return (
    <View style={[styles.container, style]}>
      <LinearGradient
        colors={[colors.bg0, colors.bg1, "#05263B"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 }
});
