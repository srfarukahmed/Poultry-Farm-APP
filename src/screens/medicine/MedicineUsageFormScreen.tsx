import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button, HelperText, Text, TextInput } from "react-native-paper";
import GradientBackground from "../../components/GradientBackground";
import GlassCard from "../../components/GlassCard";
import TopBar from "../../components/TopBar";
import RemoteIcon from "../../components/RemoteIcon";
import { colors } from "../../theme/theme";
import { ui } from "../../theme/ui";
import { usePoultrix } from "../../store/PoultrixStore";
import { uid } from "../../utils/id";
import { formatDate } from "../../utils/format";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { InventoryStackParamList } from "../../navigation/modules/InventoryStack";

type Props = NativeStackScreenProps<InventoryStackParamList, "MedicineUsageForm">;

export default function MedicineUsageFormScreen({ navigation, route }: Props) {
  const { state, dispatch } = usePoultrix();
  const id = route.params?.id;
  const existing = state.medicineUsage.find((u) => u.id === id);

  const [batchId, setBatchId] = useState(existing?.batchId ?? state.batches[0]?.id ?? "");
  const [medicineId, setMedicineId] = useState(existing?.medicineId ?? state.medicines[0]?.id ?? "");
  const [dosage, setDosage] = useState(existing?.dosage ?? "");
  const [qtyUsed, setQtyUsed] = useState(String(existing?.qtyUsed ?? ""));
  const [date, setDate] = useState(existing?.date ?? new Date().toISOString());

  const batchName = useMemo(() => state.batches.find((b) => b.id === batchId)?.name ?? "Select batch", [batchId, state.batches]);
  const medName = useMemo(() => state.medicines.find((m) => m.id === medicineId)?.name ?? "Select medicine", [medicineId, state.medicines]);

  const can = batchId && medicineId && dosage.trim().length > 0 && Number(qtyUsed) > 0;

  const onSave = () => {
    dispatch({
      type: "UPSERT_MEDICINE_USAGE",
      payload: {
        id: existing?.id ?? uid(),
        batchId,
        medicineId,
        dosage: dosage.trim(),
        qtyUsed: Number(qtyUsed),
        date,
      },
    });
    navigation.goBack();
  };

  return (
    <GradientBackground>
      <TopBar title={existing ? "Edit Medicine Usage" : "Add Medicine Usage"} left={{ icon: "mdi:arrow-left", onPress: () => navigation.goBack() }} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: 30 }}>
        <GlassCard>
          <Text variant="titleMedium" style={{ color: colors.text, fontWeight: "800" }}>
            Usage entry
          </Text>
          <Text style={{ color: colors.subtext, marginTop: 6, lineHeight: 18 }}>
            Select batch & medicine, enter dosage note and quantity used (deducted from stock automatically).
          </Text>

          {/* Batch quick selector */}
          <Text style={styles.label}>Batch</Text>
          <Button
            mode="contained-tonal"
            onPress={() => {
              const idx = Math.max(0, state.batches.findIndex((b) => b.id === batchId));
              const next = state.batches[(idx + 1) % Math.max(1, state.batches.length)];
              if (next) setBatchId(next.id);
            }}
            style={ui.btnSecondary}
            contentStyle={ui.btnContent}
            labelStyle={ui.btnLabel}
          >
            {batchName}
          </Button>

          <Text style={styles.label}>Medicine</Text>
          <Button
            mode="contained-tonal"
            onPress={() => {
              const idx = Math.max(0, state.medicines.findIndex((m) => m.id === medicineId));
              const next = state.medicines[(idx + 1) % Math.max(1, state.medicines.length)];
              if (next) setMedicineId(next.id);
            }}
            style={ui.btnSecondary}
            contentStyle={ui.btnContent}
            labelStyle={ui.btnLabel}
          >
            {medName}
          </Button>

          <TextInput
            mode="outlined"
            label="Dosage / Notes"
            value={dosage}
            onChangeText={setDosage}
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:text-long" color={colors.subtext} />} />}
          />

          <TextInput
            mode="outlined"
            label="Quantity used"
            value={qtyUsed}
            onChangeText={setQtyUsed}
            keyboardType="number-pad"
            outlineStyle={{ borderRadius: 14 }}
            style={styles.input}
            left={<TextInput.Icon icon={() => <RemoteIcon name="mdi:minus-circle-outline" color={colors.subtext} />} />}
          />
          <HelperText type="info" visible style={{ color: "rgba(234,242,255,0.55)" }}>
            Date: {formatDate(date)}
          </HelperText>

          <Button
            mode="contained"
            disabled={!can}
            onPress={onSave}
            style={[ui.btnPrimary, { marginTop: 8 }]}
            contentStyle={ui.btnContent}
            labelStyle={ui.btnLabel}
          >
            Save usage
          </Button>

          {(!state.batches.length || !state.medicines.length) ? (
            <View style={{ marginTop: 12 }}>
              <Text style={{ color: colors.warning, lineHeight: 18 }}>
                Tip: Add at least one batch and one medicine first to record usage.
              </Text>
            </View>
          ) : null}
        </GlassCard>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  label: { color: colors.subtext, marginTop: 12, marginBottom: 6, fontWeight: "700" },
  input: { marginTop: 10, backgroundColor: "rgba(8,26,42,0.65)" },
});
