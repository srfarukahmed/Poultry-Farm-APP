import React, { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";

export default function ChangePasswordScreen({ navigation }: any) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const can = next.length >= 4 && next === confirm;

  return (
    <GradientBackground>
      <TopBar title="Change Password" left={{ icon: "mdi:arrow-left", onPress: () => navigation.goBack() }} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}>
        <GlassCard>
          <Text variant="titleMedium" style={{ color: colors.text, fontWeight: "700" }}>Update password</Text>
          <Text style={{ color: colors.subtext, marginTop: 6 }}>
            UI only (no backend). Implement API later.
          </Text>

          <TextInput
            mode="outlined"
            label="Current password"
            value={current}
            onChangeText={setCurrent}
            secureTextEntry
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:lock-outline" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="New password"
            value={next}
            onChangeText={setNext}
            secureTextEntry
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:lock-reset" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="Confirm new password"
            value={confirm}
            onChangeText={setConfirm}
            secureTextEntry
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:lock-check-outline" color={colors.subtext} />} />}
          />

          <Button
            mode="contained"
            disabled={!can}
            onPress={() => navigation.goBack()}
            style={{ marginTop: 14, borderRadius: 14, backgroundColor: colors.primary }}
            contentStyle={{ paddingVertical: 10 }}
          >
            Save (UI)
          </Button>

          {!can && confirm.length > 0 ? (
            <Text style={{ color: colors.danger, marginTop: 10 }}>
              Passwords must match and be at least 4 characters.
            </Text>
          ) : null}
        </GlassCard>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  input: { marginTop: 10, backgroundColor: "rgba(8,26,42,0.65)" },
});
