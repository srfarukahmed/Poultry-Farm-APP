import React, { useMemo, useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import BubbleField from "../../components/BubbleField";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { usePoultrix } from "../../store/PoultrixStore";
import { uid } from "../../utils/id";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AuthStackParamList } from "../../navigation/AuthStack";

type Props = NativeStackScreenProps<AuthStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const { dispatch } = usePoultrix();
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const canLogin = emailOrPhone.trim().length >= 6 && password.length >= 4;

  const logoUrl = useMemo(
    () => "https://api.iconify.design/mdi:chicken.svg?color=%2300c2a8",
    []
  );

  const onLogin = () => {
    const token = "jwt_" + uid();
    dispatch({
      type: "LOGIN",
      token,
      user: {
        id: uid(),
        name: "Poultrix User",
        emailOrPhone: emailOrPhone.trim(),
        gender: "Other",
        farmName: "My Farm",
        address: "Bangladesh",
        avatarUrl: "https://api.iconify.design/mdi:account.svg?color=%2334b3ff",
      },
    });
  };

  return (
    <GradientBackground>
      <BubbleField />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.container}>
          <View style={styles.brandRow}>
            <RemoteIcon name="mdi:chicken" size={34} color={colors.primary} />
            <Text variant="headlineSmall" style={styles.brand}>Poultrix</Text>
          </View>
          <Text style={styles.tagline}>Smart Poultry Farm & Marketplace</Text>

          <GlassCard style={{ marginTop: 18 }}>
            <Text variant="titleLarge" style={styles.title}>Welcome back</Text>
            <Text style={styles.subtitle}>Login to manage your farm with modern tools</Text>

            <TextInput
              mode="outlined"
              label="Phone number / Email"
              value={emailOrPhone}
              onChangeText={setEmailOrPhone}
              autoCapitalize="none"
              outlineStyle={{ borderRadius: 14 }}
              style={styles.input}
              left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:email-outline" color={colors.subtext} />} />}
            />
            <TextInput
              mode="outlined"
              label="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              outlineStyle={{ borderRadius: 14 }}
              style={styles.input}
              left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:lock-outline" color={colors.subtext} />} />}
            />

            <Button
              mode="contained"
              onPress={onLogin}
              disabled={!canLogin}
              contentStyle={{ paddingVertical: 10 }}
              style={styles.primaryBtn}
            >
              Login
            </Button>

            <View style={styles.bottomRow}>
              <Text style={{ color: colors.subtext }}>New here?</Text>
              <Button mode="text" onPress={() => navigation.navigate("Register")} textColor={colors.secondary}>
                Register
              </Button>
            </View>
          </GlassCard>

          <View style={{ marginTop: 14, alignItems: "center" }}>
            <Text style={{ color: colors.subtext, fontSize: 12 }}>
              Frontend-only demo (local data). JWT simulated.
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", paddingHorizontal: 18 },
  brandRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 },
  brand: { color: colors.text, fontWeight: "700" },
  tagline: { textAlign: "center", color: colors.subtext, marginTop: 6 },
  title: { color: colors.text, fontWeight: "700" },
  subtitle: { color: colors.subtext, marginTop: 6, marginBottom: 14 },
  input: { marginTop: 10, backgroundColor: "rgba(8,26,42,0.65)" },
  primaryBtn: { marginTop: 14, borderRadius: 14, backgroundColor: colors.primary },
  bottomRow: { marginTop: 10, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
});
