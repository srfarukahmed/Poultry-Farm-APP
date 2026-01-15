import React, { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Button, Text, TextInput, SegmentedButtons } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { usePoultrix } from "../../store/PoultrixStore";

export default function EditProfileScreen({ navigation }: any) {
  const { state, dispatch } = usePoultrix();
  const u = state.user;

  const [name, setName] = useState(u?.name ?? "");
  const [emailOrPhone, setEmailOrPhone] = useState(u?.emailOrPhone ?? "");
  const [gender, setGender] = useState(u?.gender ?? "Other");
  const [farmName, setFarmName] = useState(u?.farmName ?? "");
  const [address, setAddress] = useState(u?.address ?? "");

  const can = name.trim() && emailOrPhone.trim() && farmName.trim() && address.trim();

  const onSave = () => {
    dispatch({ type: "UPDATE_PROFILE", payload: { name: name.trim(), emailOrPhone: emailOrPhone.trim(), gender: gender as any, farmName: farmName.trim(), address: address.trim() } });
    navigation.goBack();
  };

  return (
    <GradientBackground>
      <TopBar title="Edit Profile" left={{ icon: "mdi:arrow-left", onPress: () => navigation.goBack() }} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}>
        <GlassCard>
          <Text variant="titleMedium" style={{ color: colors.text, fontWeight: "700" }}>Personal & farm info</Text>

          <TextInput mode="outlined" label="Name" value={name} onChangeText={setName} outlineStyle={{ borderRadius: 14 }} style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:account-outline" color={colors.subtext} />} />} />

          <TextInput mode="outlined" label="Phone / Email" value={emailOrPhone} onChangeText={setEmailOrPhone} outlineStyle={{ borderRadius: 14 }} style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:phone-outline" color={colors.subtext} />} />} />

          <Text style={{ color: colors.subtext, marginTop: 10, marginBottom: 6 }}>Gender</Text>
          <SegmentedButtons
            value={gender as any}
            onValueChange={(v) => setGender(v as any)}
            buttons={[
              { value: "Male", label: "Male" },
              { value: "Female", label: "Female" },
              { value: "Other", label: "Other" },
            ]}
          />

          <TextInput mode="outlined" label="Farm Name" value={farmName} onChangeText={setFarmName} outlineStyle={{ borderRadius: 14 }} style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:home-city-outline" color={colors.subtext} />} />} />

          <TextInput mode="outlined" label="Address" value={address} onChangeText={setAddress} outlineStyle={{ borderRadius: 14 }} style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:map-marker-outline" color={colors.subtext} />} />} />

          <Button mode="contained" disabled={!can} onPress={onSave} style={{ marginTop: 14, borderRadius: 14, backgroundColor: colors.primary }} contentStyle={{ paddingVertical: 10 }}>
            Save changes
          </Button>
        </GlassCard>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  input: { marginTop: 10, backgroundColor: "rgba(8,26,42,0.65)" },
});
