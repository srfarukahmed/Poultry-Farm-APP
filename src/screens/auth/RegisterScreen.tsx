import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import { Button, Text, TextInput, SegmentedButtons } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import BubbleField from "../../components/BubbleField";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { usePoultrix } from "../../store/PoultrixStore";
import { uid } from "../../utils/id";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { AuthStackParamList } from "../../navigation/AuthStack";

type Props = NativeStackScreenProps<AuthStackParamList, "Register">;

export default function RegisterScreen({ navigation }: Props) {
  const { dispatch } = usePoultrix();
  const [name, setName] = useState("");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Other");
  const [farmName, setFarmName] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");

  const can = name.trim() && emailOrPhone.trim() && farmName.trim() && address.trim() && password.length >= 4;

  const onRegister = () => {
    const token = "jwt_" + uid();
    dispatch({
      type: "LOGIN",
      token,
      user: {
        id: uid(),
        name: name.trim(),
        emailOrPhone: emailOrPhone.trim(),
        gender,
        farmName: farmName.trim(),
        address: address.trim(),
        avatarUrl: "https://api.iconify.design/mdi:account.svg?color=%2300c2a8",
      },
    });
  };

  return (
    <GradientBackground>
      <BubbleField count={12} />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.container}>
          <GlassCard>
            <Text variant="titleLarge" style={styles.title}>Create account</Text>
            <Text style={styles.subtitle}>Set up your farm profile in a minute</Text>

            <TextInput
              mode="outlined"
              label="Name"
              value={name}
              onChangeText={setName}
              outlineStyle={{ borderRadius: 14 }}
              style={styles.input}
              left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:account-outline" color={colors.subtext} />} />}
            />
            <TextInput
              mode="outlined"
              label="Phone number / Email"
              value={emailOrPhone}
              onChangeText={setEmailOrPhone}
              autoCapitalize="none"
              outlineStyle={{ borderRadius: 14 }}
              style={styles.input}
              left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:phone-outline" color={colors.subtext} />} />}
            />

            <View style={{ marginTop: 10 }}>
              <Text style={{ color: colors.subtext, marginBottom: 6 }}>Gender</Text>
              <SegmentedButtons
                value={gender}
                onValueChange={(v) => setGender(v as any)}
                buttons={[
                  { value: "Male", label: "Male" },
                  { value: "Female", label: "Female" },
                  { value: "Other", label: "Other" },
                ]}
              />
            </View>

            <TextInput
              mode="outlined"
              label="Farm Name"
              value={farmName}
              onChangeText={setFarmName}
              outlineStyle={{ borderRadius: 14 }}
              style={styles.input}
              left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:home-city-outline" color={colors.subtext} />} />}
            />
            <TextInput
              mode="outlined"
              label="Address"
              value={address}
              onChangeText={setAddress}
              outlineStyle={{ borderRadius: 14 }}
              style={styles.input}
              left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:map-marker-outline" color={colors.subtext} />} />}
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
              disabled={!can}
              onPress={onRegister}
              contentStyle={{ paddingVertical: 10 }}
              style={styles.primaryBtn}
            >
              Register & Login
            </Button>

            <View style={styles.bottomRow}>
              <Text style={{ color: colors.subtext }}>Already have an account?</Text>
              <Button mode="text" onPress={() => navigation.navigate("Login")} textColor={colors.secondary}>
                Login
              </Button>
            </View>
          </GlassCard>
        </View>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", paddingHorizontal: 18 },
  title: { color: colors.text, fontWeight: "700" },
  subtitle: { color: colors.subtext, marginTop: 6, marginBottom: 8 },
  input: { marginTop: 10, backgroundColor: "rgba(8,26,42,0.65)" },
  primaryBtn: { marginTop: 14, borderRadius: 14, backgroundColor: colors.primary },
  bottomRow: { marginTop: 10, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
});
