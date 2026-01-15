import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, Text, TextInput, SegmentedButtons } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { usePoultrix } from "../../store/PoultrixStore";
import { uid } from "../../utils/id";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { BatchesStackParamList } from "../../navigation/modules/BatchesStack";

type Props = NativeStackScreenProps<BatchesStackParamList, "BatchForm">;

export default function BatchFormScreen({ navigation, route }: Props) {
  const { state, dispatch } = usePoultrix();
  const id = route.params?.id;
  const existing = state.batches.find(b => b.id === id);

  const [name, setName] = useState(existing?.name ?? "");
  const [breed, setBreed] = useState(existing?.breed ?? "");
  const [startDate, setStartDate] = useState(existing?.startDate ?? new Date().toISOString());
  const [initialQty, setInitialQty] = useState(String(existing?.initialQty ?? ""));
  const [status, setStatus] = useState<"Active" | "Sold">(existing?.status ?? "Active");

  const can = name.trim() && breed.trim() && Number(initialQty) > 0;

  const onSave = () => {
    const payload = {
      id: existing?.id ?? uid(),
      name: name.trim(),
      breed: breed.trim(),
      startDate,
      initialQty: Number(initialQty),
      status,
      dailyWeight: existing?.dailyWeight ?? [],
      dailyMortality: existing?.dailyMortality ?? [],
    };
    dispatch({ type: "UPSERT_BATCH", payload });
    navigation.goBack();
  };

  return (
    <GradientBackground>
      <TopBar
        title={existing ? "Edit Batch" : "Add Batch"}
        subtitle="Breed, age & quantity"
        left={{ icon: "mdi:arrow-left", onPress: () => navigation.goBack() }}
      />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}>
        <GlassCard>
          <Text variant="titleMedium" style={{ color: colors.text, fontWeight: "700" }}>
            Batch information
          </Text>

          <TextInput
            mode="outlined"
            label="Batch name (e.g., Broiler Batch – Jan 2026)"
            value={name}
            onChangeText={setName}
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:rename-box" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="Breed"
            value={breed}
            onChangeText={setBreed}
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:feather" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="Start date (ISO)"
            value={startDate}
            onChangeText={setStartDate}
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:calendar" color={colors.subtext} />} />}
          />
          <TextInput
            mode="outlined"
            label="Initial quantity"
            value={initialQty}
            onChangeText={setInitialQty}
            keyboardType="number-pad"
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:counter" color={colors.subtext} />} />}
          />

          <View style={{ marginTop: 10 }}>
            <Text style={{ color: colors.subtext, marginBottom: 6 }}>Status</Text>
            <SegmentedButtons
              value={status}
              onValueChange={(v) => setStatus(v as any)}
              buttons={[
                { value: "Active", label: "Active" },
                { value: "Sold", label: "Sold" },
              ]}
            />
          </View>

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
