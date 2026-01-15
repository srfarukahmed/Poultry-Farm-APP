import React, { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { usePoultrix } from "../../store/PoultrixStore";
import { uid } from "../../utils/id";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { InventoryStackParamList } from "../../navigation/modules/InventoryStack";

type Props = NativeStackScreenProps<InventoryStackParamList, "FeedForm">;

export default function FeedFormScreen({ navigation, route }: Props) {
  const { state, dispatch } = usePoultrix();
  const id = route.params?.id;
  const existing = state.feeds.find(f => f.id === id);

  const [name, setName] = useState(existing?.name ?? "");
  const [qtyKg, setQtyKg] = useState(String(existing?.qtyKg ?? ""));
  const [threshold, setThreshold] = useState(String(existing?.lowStockThresholdKg ?? 20));

  const can = name.trim() && Number(qtyKg) >= 0 && Number(threshold) >= 0;

  const onSave = () => {
    dispatch({
      type: "UPSERT_FEED",
      payload: {
        id: existing?.id ?? uid(),
        name: name.trim(),
        qtyKg: Number(qtyKg),
        lowStockThresholdKg: Number(threshold),
      }
    });
    navigation.goBack();
  };

  return (
    <GradientBackground>
      <TopBar title={existing ? "Edit Feed" : "Add Feed"} left={{ icon: "mdi:arrow-left", onPress: () => navigation.goBack() }} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}>
        <GlassCard>
          <Text variant="titleMedium" style={{ color: colors.text, fontWeight: "700" }}>Feed stock</Text>

          <TextInput
            mode="outlined"
            label="Feed name"
            value={name}
            onChangeText={setName}
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:tag-outline" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="Available quantity (kg)"
            value={qtyKg}
            onChangeText={setQtyKg}
            keyboardType="decimal-pad"
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:scale" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="Low-stock threshold (kg)"
            value={threshold}
            onChangeText={setThreshold}
            keyboardType="decimal-pad"
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:alert-outline" color={colors.subtext} />} />}
          />

          <Button
            mode="contained"
            disabled={!can}
            onPress={onSave}
            style={{ marginTop: 14, borderRadius: 14, backgroundColor: colors.primary }}
            contentStyle={{ paddingVertical: 10 }}
          >
            Save
          </Button>
        </GlassCard>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  input: { marginTop: 10, backgroundColor: "rgba(8,26,42,0.65)" },
});
