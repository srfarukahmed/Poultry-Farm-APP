import React from "react";
import { StyleSheet, View } from "react-native";
import { Button, Text } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { usePoultrix } from "../../store/PoultrixStore";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { ProfileStackParamList } from "../../navigation/modules/ProfileStack";

type Props = NativeStackScreenProps<ProfileStackParamList, "ProfileHome">;

export default function ProfileScreen({ navigation }: Props) {
  const { state, dispatch } = usePoultrix();
  const user = state.user;

  return (
    <GradientBackground>
      <TopBar title="Profile" subtitle="Account & farm identity" />
      <View style={{ paddingHorizontal: 14 }}>
        <GlassCard>
          <View style={styles.header}>
            <RemoteIcon name="mdi:account-circle" color={colors.secondary} size={52} />
            <View style={{ flex: 1 }}>
              <Text variant="titleLarge" style={{ color: colors.text, fontWeight: "800" }}>{user?.name ?? "—"}</Text>
              <Text style={{ color: colors.subtext, marginTop: 4 }}>{user?.farmName ?? ""}</Text>
              <Text style={{ color: "rgba(234,242,255,0.55)", marginTop: 2 }}>{user?.address ?? ""}</Text>
              <Text style={{ color: "rgba(234,242,255,0.55)", marginTop: 2 }}>{user?.emailOrPhone ?? ""}</Text>
            </View>
          </View>

          <View style={{ gap: 10, marginTop: 14 }}>
            <Button mode="contained-tonal" onPress={() => navigation.navigate("EditProfile")} style={{ borderRadius: 14 }}>
              Edit profile
            </Button>
            <Button mode="contained-tonal" onPress={() => navigation.navigate("ChangePassword")} style={{ borderRadius: 14 }}>
              Change password
            </Button>
            <Button mode="contained" onPress={() => dispatch({ type: "LOGOUT" })} style={{ borderRadius: 14, backgroundColor: colors.danger }}>
              Logout
            </Button>
          </View>
        </GlassCard>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", gap: 12, alignItems: "center" },
});
