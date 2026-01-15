import React from "react";
import { StyleSheet, View } from "react-native";
import { IconButton, Text } from "react-native-paper";
import RemoteIcon from "./RemoteIcon";
import { colors } from "../theme/theme";

export default function TopBar({
  title,
  subtitle,
  left,
  right,
}: {
  title: string;
  subtitle?: string;
  left?: { icon: string; onPress: () => void };
  right?: { icon: string; onPress: () => void };
}) {
  return (
    <View style={styles.wrap}>
      <View style={styles.left}>
        {left ? (
          <IconButton
            icon={() => <RemoteIcon name={left.icon} color={colors.text} size={22} />}
            onPress={left.onPress}
            mode="contained-tonal"
            containerColor="rgba(14,43,58,0.75)"
          />
        ) : (
          <View style={{ width: 44 }} />
        )}
      </View>

      <View style={styles.center}>
        <Text variant="titleLarge" style={styles.title}>{title}</Text>
        {subtitle ? <Text variant="labelMedium" style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      <View style={styles.right}>
        {right ? (
          <IconButton
            icon={() => <RemoteIcon name={right.icon} color={colors.text} size={22} />}
            onPress={right.onPress}
            mode="contained-tonal"
            containerColor="rgba(14,43,58,0.75)"
          />
        ) : (
          <View style={{ width: 44 }} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingTop: 54, paddingHorizontal: 14, paddingBottom: 10, flexDirection: "row", alignItems: "center" },
  left: { width: 54, alignItems: "flex-start" },
  right: { width: 54, alignItems: "flex-end" },
  center: { flex: 1, alignItems: "center" },
  title: { color: colors.text, letterSpacing: 0.2 },
  subtitle: { color: colors.subtext, marginTop: 2 },
});
